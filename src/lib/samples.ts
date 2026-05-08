import type { SamplePattern } from "./types";

export const SAMPLES: SamplePattern[] = [
  {
    id: "sample-email",
    category: "format",
    name: "Email address (RFC-ish)",
    pattern: String.raw`[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,24}`,
    flags: "gi",
    description: "Catch typical email addresses; not a strict RFC parser, but covers >99% of real-world cases.",
    test:
      "Reach out at hello@finch.dev or alex+spam@example.co.uk for support.\n" +
      "Bad ones: foo@bar (no TLD), @no-user.com (no local), spaced @ wrong.io.",
  },
  {
    id: "sample-url",
    category: "web",
    name: "HTTP(S) URL",
    pattern:
      String.raw`https?://(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?::\d+)?(?:/[^\s]*)?`,
    flags: "gi",
    description: "Match http:// or https:// URLs with optional port and path.",
    test:
      "Docs: https://example.com/path?query=1.\n" +
      "Insecure: http://localhost:3000/api/v1/items.\n" +
      "Skipped: ftp://files.example.org and just example.com.",
  },
  {
    id: "sample-ipv4",
    category: "format",
    name: "IPv4 address",
    pattern: String.raw`\b(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}\b`,
    flags: "g",
    description: "Strict IPv4 (each octet 0-255). Rejects 999.999.999.999.",
    test: "Hosts: 10.0.0.1, 192.168.1.255, 8.8.8.8. Bad: 999.0.0.1, 1.2.3.",
  },
  {
    id: "sample-iso-date",
    category: "format",
    name: "ISO-8601 date (YYYY-MM-DD)",
    pattern: String.raw`\b\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])\b`,
    flags: "g",
    description: "Match ISO calendar dates with valid months and days.",
    test: "Releases on 2025-04-28 and 2024-12-31, but not 2025-13-01 or 2025-02-30.",
  },
  {
    id: "sample-uuid",
    category: "format",
    name: "UUID v1-v5",
    pattern:
      String.raw`\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}\b`,
    flags: "g",
    description: "Match RFC-4122 UUID v1-v5 with the variant nibble check.",
    test: "user 550e8400-e29b-41d4-a716-446655440000 and 6ba7b810-9dad-11d1-80b4-00c04fd430c8.",
  },
  {
    id: "sample-hex",
    category: "code",
    name: "Hex color #RRGGBB or #RGB",
    pattern: String.raw`#(?:[0-9a-fA-F]{3}){1,2}\b`,
    flags: "g",
    description: "Match short or long hexadecimal CSS colors.",
    test: "Theme uses #fff, #1a1a1a, and #ff8800 for accents.",
  },
  {
    id: "sample-semver",
    category: "code",
    name: "Semantic version",
    pattern:
      String.raw`\bv?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?\b`,
    flags: "g",
    description: "SemVer 2.0 with optional prerelease + build metadata.",
    test: "Pinned to 1.4.2, current is v2.0.0-rc.1+build.42, dropping 1.0.0-alpha.",
  },
  {
    id: "sample-words",
    category: "string",
    name: "Words longer than N",
    pattern: String.raw`\b[A-Za-z]{6,}\b`,
    flags: "g",
    description: "Match alphabetic words of 6+ characters — quick way to surface long terms.",
    test:
      "The quick brown fox jumps over the lazy dog, but typescript developers prefer programming over jumping.",
  },
  {
    id: "sample-named-groups",
    category: "string",
    name: "Named groups: log lines",
    pattern:
      String.raw`(?<ts>\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)\s+(?<level>INFO|WARN|ERROR)\s+(?<msg>.+)`,
    flags: "gm",
    description: "Parse RFC-3339 timestamped log lines into ts/level/msg named groups.",
    test:
      "2025-04-28T08:01:00Z INFO  service started\n" +
      "2025-04-28T08:02:13Z WARN  cache miss for key=user:42\n" +
      "2025-04-28T08:02:14Z ERROR upstream timeout after 5s",
  },
  {
    id: "sample-substitute",
    category: "string",
    name: "Substitute: snake_case → kebab-case",
    pattern: String.raw`_([a-z])`,
    flags: "g",
    description: "Replace underscores in snake_case with kebab-case dashes.",
    test: "max_steps user_session foo_bar_baz",
    replace: "-$1",
  },
];

export function findSample(id: string): SamplePattern | undefined {
  return SAMPLES.find((s) => s.id === id);
}
