# Daily briefing bot (Task 2)

A Hermes cron job that sends me a short AI news briefing on Telegram every weekday morning.
Built with the Hermes tutorial "Daily Briefing Bot".

## Job settings

| Setting | Value |
|---|---|
| Job name | Morning briefing |
| Job id | `9af000177d4b` |
| Schedule | `0 8 * * 1-5` → Monday–Friday at 08:00 |
| Timezone | `Europe/Istanbul` |
| Delivery | `telegram` (my Telegram bot from Task 1, home chat = my user id) |
| Model | `upstage/solar-mini-4-5:free` (Nous Portal) |
| Tools | web search & extract |

## Prompt

The prompt is self-contained (topic, number of stories, time window, format, tone),
because a cron job runs in a fresh session with no memory of earlier chats.

```text
Search the web for news about AI agents and open-source LLMs published in the last 24 hours
(on Mondays, the last 72 hours). Pick the 3 most important stories and skip duplicates,
press releases and rumours. Write a short morning briefing in English for an electrical
engineering student: start with the line "Morning briefing - <weekday, date>", then number
the stories 1 to 3. For each story give a bold headline, a two-sentence summary in plain
language, and one source link. Do not add extra stories or runner-ups. End with the line
"Have a good day." Keep the whole briefing under 200 words and use a friendly,
professional tone.
```

## How the prompt was tuned

1. First test in the chat: *Search the web for the latest news on "AI agents and open-source
   LLMs" and summarize the top 3 stories with links.* The answer had no title or date, long
   technical summaries, no numbering, and an extra "runner-up" story.
2. Final prompt (above): fixed time window, skip rules, numbered stories, two-sentence
   summaries, one link each, no extra stories, a word limit and a tone.

## Commands

```bash
# create the job
docker exec -it hermes hermes cron create "0 8 * * 1-5" '<prompt above>' \
  --name "Morning briefing" --timezone Europe/Istanbul --deliver telegram

# list jobs / trigger once manually
docker exec hermes hermes cron list
docker exec hermes hermes cron run 9af000177d4b
```

The gateway container (`docker run -d --name hermes ... gateway run`) must be running,
because it runs the cron scheduler.
