# Hermes Agent (EE471 Week 12)

This folder holds the non-secret files of my Hermes Agent setup. The agent
runs in Docker, uses a free model through Nous Portal and talks to me on Telegram.

## Setup

| Item | Choice |
|---|---|
| Platform | [Hermes Agent](https://hermes-agent.nousresearch.com/docs) (Nous Research), official Docker image `nousresearch/hermes-agent:stable` |
| Sandbox | The whole agent runs inside a Docker container. It can only see its data folder (`~/.hermes` → `/opt/data`), not my files. |
| Model | `upstage/solar-mini-4-5:free` via Nous Portal (Free plan) |
| Tools | Only **web search & extract** is enabled (image generation, speech-to-text and browser automation are off). |
| Channel | Telegram bot created with @BotFather |
| Allow-list | `TELEGRAM_ALLOWED_USERS` = my numeric Telegram user ID only |
| Dangerous commands | `approvals.mode: manual` → the agent must ask me before running them |
| Timezone | `timezone: Europe/Istanbul` (used by the cron jobs) |
| GitHub access | Fine-grained token for this repository only (Contents and Pull requests: read/write), given as the environment variable `AGENT_GITHUB_PAT` |
| Main branch | Ruleset "Protect main": pull request required, "Ruff lint and format check" must pass, no force pushes or deletions. Only the semantic-release deploy key may push to main. |

## Commands

```bash
# 1) Download the image
docker pull nousresearch/hermes-agent:stable

# 2) Setup wizard (model provider + tools), writes ~/.hermes/config.yaml and ~/.hermes/.env
mkdir -p ~/.hermes
docker run -it --rm -v ~/.hermes:/opt/data nousresearch/hermes-agent:stable setup

# 3) Telegram bot token + allow-list
docker run -it --rm -v ~/.hermes:/opt/data nousresearch/hermes-agent:stable setup gateway

# 4) Safety settings
docker run --rm -v ~/.hermes:/opt/data nousresearch/hermes-agent:stable config set approvals.mode manual
docker run --rm -v ~/.hermes:/opt/data nousresearch/hermes-agent:stable config set timezone Europe/Istanbul

# 5) Run the gateway (Telegram + cron scheduler) in the background
docker run -d --name hermes --restart unless-stopped -v ~/.hermes:/opt/data nousresearch/hermes-agent:stable gateway run
docker logs -f hermes
```

## Task 4: GitHub token for the agent

Hermes never hands its own `GITHUB_TOKEN` / `GH_TOKEN` to the shell commands the
model runs, so the token is stored under a name of my own and explicitly allowed
through:

```bash
# store the token without showing it on the screen
docker exec -it hermes bash -c 'read -rs -p "Token: " T; echo; printf "AGENT_GITHUB_PAT=%s\n" "$T" >> /opt/data/.env'
# let only this variable reach the agent's terminal
docker exec hermes hermes config set terminal.env_passthrough '["AGENT_GITHUB_PAT"]'
docker restart hermes
```

semantic-release pushes its `chore(release)` commit to the protected main branch
with a deploy key (secret `DEPLOY_KEY`, `ssh-key` in `ci_version.yaml`,
`repositoryUrl` in `release.config.js`); the deploy key is the only bypass in the ruleset.

## Note: after a Windows restart

Docker Desktop can start the container before WSL is ready. The `~/.hermes`
folder then looks empty to the agent (no Telegram, no cron jobs). Open Ubuntu
first and run `docker restart hermes`.

## Files

- `config.yaml` – copy of the agent's configuration (`~/.hermes/config.yaml`). It contains no secrets.
- `.env.example` – the environment variables the agent needs, **without** values.

Secrets (bot token, GitHub token) live only in `~/.hermes/.env` on my machine.
They are never pasted into the chat and never committed.
