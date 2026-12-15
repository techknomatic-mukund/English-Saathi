/**
 * Grammar checking with the free public LanguageTool API (no account or API key needed).
 * Needs internet. The sentence text is sent to api.languagetool.org.
 */
const ENDPOINT = 'https://api.languagetool.org/v2/check';

export interface GrammarIssue {
  message: string;
  offset: number;
  length: number;
  replacement?: string;
}

export interface GrammarResult {
  /** The sentence that was checked (capitalised, punctuated). */
  checked: string;
  /** The sentence with suggested fixes applied. */
  corrected: string;
  issues: GrammarIssue[];
}

/** Speech recognition returns lowercase text without punctuation; tidy it so those aren't flagged. */
export function prepareSentence(raw: string): string {
  const t = raw.trim().replace(/\s+/g, ' ');
  if (!t) return t;
  const cap = t.charAt(0).toUpperCase() + t.slice(1);
  return /[.?!]$/.test(cap) ? cap : `${cap}.`;
}

export async function checkGrammar(raw: string): Promise<GrammarResult> {
  const checked = prepareSentence(raw);
  const body = new URLSearchParams({
    language: 'en-US',
    text: checked,
    // Spoken text has no reliable casing/punctuation, so ignore those rule groups.
    disabledCategories: 'TYPOGRAPHY,PUNCTUATION,CASING',
    disabledRules: 'UPPERCASE_SENTENCE_START,WHITESPACE_RULE,COMMA_PARENTHESIS_WHITESPACE',
  });

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  let json: { matches: any[] };
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
      body: body.toString(),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`Grammar service error (${res.status})`);
    json = await res.json();
  } finally {
    clearTimeout(timer);
  }

  const issues: GrammarIssue[] = json.matches
    .map((m) => ({
      message: String(m.message),
      offset: Number(m.offset),
      length: Number(m.length),
      replacement: m.replacements?.[0]?.value as string | undefined,
    }))
    .sort((a, b) => a.offset - b.offset);

  // Apply fixes from the end so earlier offsets stay valid; skip overlaps.
  let corrected = checked;
  let lastStart = Infinity;
  for (const i of [...issues].reverse()) {
    if (i.replacement === undefined || i.offset + i.length > lastStart) continue;
    corrected = corrected.slice(0, i.offset) + i.replacement + corrected.slice(i.offset + i.length);
    lastStart = i.offset;
  }
  return { checked, corrected, issues };
}

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9' ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

/** True when the spoken repeat is (nearly) the same words as the target sentence. */
export function repeatMatches(spoken: string, target: string): boolean {
  const a = words(spoken);
  const b = words(target);
  if (!b.length) return false;
  // longest common subsequence of words
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length] / Math.max(a.length, b.length) >= 0.85;
}
