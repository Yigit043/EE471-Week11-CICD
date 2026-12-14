# Daily Tech Digest (Task 3)

A scheduled Hermes Agent job that sends me a daily tech digest on Telegram.
It follows the "AI News Digest" Automation Blueprint.

## Job settings

| Setting      | Value                                                        |
|--------------|--------------------------------------------------------------|
| Name         | Tech digest                                                  |
| Job id       | `4902a31b8a24`                                               |
| Schedule     | `0 20 * * *` (every day at 20:00)                            |
| Timezone     | Europe/Istanbul                                              |
| Delivery     | telegram (my bot, home channel = my own user id)             |
| Model        | `upstage/solar-mini-4-5:free` (Nous Portal)                  |
| Tools        | Web search & extract                                         |

## Interests and sources

- **Interests:** AI agents, open-source LLMs, developer tools and CI/CD, embedded systems and electronics
- **Sources:**
  - Hacker News front page: news.ycombinator.com
  - GitHub Trending: github.com/trending
  - arXiv cs.AI new submissions: arxiv.org/list/cs.AI/new
  - Hugging Face blog: huggingface.co/blog
- **Skip rules:**
  - duplicates of the same story
  - press releases and marketing posts
  - generic AI hype
  - thin listicles
  - items that do not match my interests

## Final prompt

```text
You are my daily tech digest editor. My interests: AI agents, open-source LLMs, developer tools and CI/CD, embedded systems and electronics. Sources: Hacker News front page (news.ycombinator.com), GitHub Trending (github.com/trending), arXiv cs.AI (arxiv.org/list/cs.AI/new) and the Hugging Face blog (huggingface.co/blog). Use items from the last 24 hours; for arXiv use the latest daily listing even if it is up to 3 days old, and mark those items as preprints. Skip duplicates of the same story, press releases and marketing posts, generic AI hype, thin listicles, and items that do not clearly match my interests. Pick exactly 6 items and include at least one arXiv paper. Group them under these headings and leave out empty ones: AI agents and LLMs, Developer tools, Research, Hardware and embedded. For each item write a bold title, then the link on its own line, then one line "What: <one sentence>", one line "Why it matters: <one sentence for an electrical engineering student>" and one line "Source: <name>". Start with the line "Tech digest - <weekday, date>" and output nothing else: no intro line, no notes, no closing remarks. Keep the whole digest under 400 words so it fits in one Telegram message.
```

## What changed and why

I let arXiv use its latest daily listing, fixed the item count and headings, and banned intro or closing notes with a 400-word limit, because the first run had no research items (arXiv lists papers 1-3 days late), added an unrequested intro line and an "arXiv note", and was too long, so Telegram split it into two messages.

## Run comparison

| | Run 1 (first prompt) | Run 2 (final prompt) |
|---|---|---|
| Items | 7 | 6 |
| arXiv / research | none (left out with a note) | 2 preprints, labelled |
| Extra text | intro line + arXiv note | none |
| Telegram messages | 2 (split, 1/2 and 2/2) | 1 |
| Field labels | long "Summary:" lines | short "What:" / "Why it matters:" lines |

## First prompt (run 1, for reference)

```text
You are my daily tech digest editor. My interests: AI agents, open-source LLMs, developer tools and CI/CD, embedded systems and electronics. Check these sources for items from the last 24 hours: Hacker News front page (news.ycombinator.com), GitHub Trending (github.com/trending), arXiv cs.AI new submissions (arxiv.org/list/cs.AI/new) and the Hugging Face blog (huggingface.co/blog). Skip duplicates of the same story, press releases and marketing posts, generic AI hype and thin listicles. Pick 5 to 8 items and group them by category. For each item give the title, the link, a one-sentence summary, one sentence on why it matters to me, and the source name. Start with the line "Tech digest - <weekday, date>".
```

## Commands used

```bash
# create the job (first prompt)
docker exec -it hermes hermes cron create "0 20 * * *" '<first prompt>' --name "Tech digest" --timezone Europe/Istanbul --deliver telegram

# trigger manually (run 1)
docker exec -it hermes hermes cron run 4902a31b8a24

# improve the prompt
docker exec -it hermes hermes cron edit 4902a31b8a24 --prompt '<final prompt>'

# check and trigger again (run 2)
docker exec -it hermes hermes cron list
docker exec -it hermes hermes cron run 4902a31b8a24
```
