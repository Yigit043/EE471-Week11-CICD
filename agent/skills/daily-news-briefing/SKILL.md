---
name: daily-news-briefing
description: "Write a time-boxed news briefing with a strict format."
version: 0.1.0
author: Hermes Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [News, Briefing, Research, Writing]
    related_skills: [competitor-news-monitor, grounded-citations]
---

# Daily News Briefing

Produce a short, time-boxed news briefing for a named audience from live web search. The user fixes the window, topic, number of stories, format and length; follow that contract exactly. This is a chat deliverable, one-off or recurring — not a monitoring setup. For persistent watches of named companies use `competitor-news-monitor`.

## When to Use

- "Morning briefing on X", "top 3 news on Y today", "summarize this week's Z news"
- The user names an audience or level ("for an electrical engineering student") and a hard format or word limit

Don't use for: continuous monitoring of named companies (use `competitor-news-monitor`), or feed reading (`rss-feeds`, `blogwatcher`).

## Procedure

### 1. Fix the contract

Extract before searching: topic, time window, audience, number of stories, per-story format, total word limit, and any required opening/closing lines. If the window is not stated, ask; a no-window "morning briefing" defaults to 24h, or 72h when today is Monday (the user's standing convention — confirm if it changes). Defaults when the user gives no per-request format: 3 stories, bold headline, exactly two plain-language sentences each, one source link per story, whole briefing under 200 words, opening `Morning briefing - <Weekday, D Month YYYY>`, closing `Have a good day.` A per-request format always overrides these.

### 2. Set the window concretely

Convert now and the window into UTC dates/times before searching. A 72h window on a Monday reaches back into the previous Saturday; keep that boundary when judging whether an item qualifies.

### 3. Collect

Run 2–4 `web_search` calls in parallel: the topic, the topic plus a date qualifier, and a variant (e.g. "open-source", "agents", "release"). Then `web_extract` the two or three most promising daily/aggregator pages to see the full dated list, not just snippets. Prefer primary artifacts — arXiv, Hugging Face, GitHub, official changelogs — and use aggregators to discover and to date coverage.

### 4. Filter before selecting

Keep only items published inside the window. Drop press-release copies, rumours and unverified posts, and duplicates of one underlying event (syndication, rewrites, multiple outlets). Check the primary artifact's own date, not the article's: a roundup can re-report a release from days earlier, so if the artifact is outside the window, drop it. Label preprints as preprints.

### 5. Select

Rank by impact for the named audience, novelty, and whether it changes practice; ignore raw stars or benchmark noise. Use exactly the requested number of stories, with no runner-ups even when the search surfaces more.

### 6. Draft in the required order

Opening line first, then numbered stories, then the closing line, nothing else. Each story: bold headline, exactly two sentences, one source link (primary where possible). No preamble, no "here are the top stories", no extra sections, no tables.

### 7. Write for the audience

Spell out acronyms on first use; if a term is essential, give a short gloss in the same sentence (e.g. "mixture-of-experts — a model that runs only a small subset of its parameters per token"). Do not add a caveat paragraph unless the story's status (preprint, unverified, pending validation) requires it.

### 8. Verify before sending

Count every word including the fixed lines and links. If over budget, trim prose inside the summaries, never the structure. Check: exactly N stories; one link each; two sentences each; no extra stories or runner-ups; opening and closing lines verbatim; every figure checked against its source.

## Pitfalls

- **Trusting the article date, not the artifact date.** Roundups re-report older releases, so a story can look in-window while the model, repo or paper predates the window — check the arXiv/HF/GitHub/changelog date before including it.
- **Counting coverage as news.** Ten outlets on one launch is one story; dedupe by the underlying event.
- **Letting vendor copy in.** A company blog post that is pure promotion is a press release; independent research, public artifacts, or verified product changes are news.
- **Repeating a rumour because it was repeated.** An unverified post or "reportedly" without a primary source is out, or explicitly labelled as unverified.
- **Overwriting the format.** Adding a runner-up, a "why it matters" section, or a second link breaks the contract even when the extra item is good.
- **Budget creep.** Fixed lines, headers and links count toward the word limit; draft, count, then trim summaries.

## Verification

- [ ] Window computed from the actual current time, not assumed.
- [ ] Every story's primary artifact is dated inside the window, or the story is excluded.
- [ ] One story per underlying event; no press releases or unlabelled rumours.
- [ ] Exact opening/closing lines, N numbered stories, two sentences each, one link each.
- [ ] Whole deliverable under the stated word limit.