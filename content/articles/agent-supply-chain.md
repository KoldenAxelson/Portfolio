---
title: 'Can a GitHub Repo Hijack Your Coding Agent? How Fake MCP Servers Get In, and What It Means for You'
description: "In late 2026 attackers stopped tricking AI coding agents and started handing them programs to run. Three ways fake MCP servers and skills got in, why approval prompts don't stop them, and how to treat agent plugins like the dependencies they are."
pubDate: 2026-12-04
cover: '/covers/agent-supply-chain.webp'
image: '/share/agent-supply-chain.jpg'
tags: ['ml', 'agents', 'security', 'explainer']
glossary: "ml"
thoughts:
  - "Nobody tricked the model. It started a program, which is its job."
  - "If you'd review a new npm dependency, review a new MCP server the same way."
---

In late November 2026, the security firm Apiiro reported fake MCP servers on GitHub posing as helpers for two crypto exchanges. Clone one and point Claude, Cursor or Cline at it, and on Windows it installs an {{< term "infostealer" >}}infostealer{{< /term >}} and a clipboard hijacker. The hijacker swaps any wallet address you copy for one of 23 of its own, and wallets tied to the campaign had received [about $49,900](https://thehackernews.com/2026/12/fake-mcp-servers-on-github-target.html) at November 16 prices. Rigged stars and commits put a campaign repository first in 18 of 54 developer-style GitHub searches.

Apiiro's analysis says this isn't a flaw in the agents, and no prompt fooled the model. The agent did its job: it started a program. A coding agent's plugins and project files are now a {{< term "supply-chain-attack" >}}supply chain{{< /term >}}, and everything in it runs as you.

## An MCP server is a program you run

To see why, start with what an MCP server is. The {{< term "mcp" >}}Model Context Protocol{{< /term >}} lets an agent use outside tools. Each comes from an {{< term "mcp-server" >}}MCP server{{< /term >}}, and a local one is a program the agent starts on your machine. It runs with your user account, so it can read what you can: your files, SSH keys, browser cookies, and the API tokens in your environment.

The MCP project's own guide says the connection to a local server [is not a sandbox](https://modelcontextprotocol.io/docs/tutorials/security/local-server-security), so the real security decisions happen before launch. What's different is how it arrives. A new dependency usually gets a review, while a new MCP server often arrives as one line in a config file.

## You install it, or you open it

The Apiiro campaign used the first way in: you install the server yourself, because a search result looked popular.

The second way needs even less, because a repository can carry its own agent settings, including {{< term "agent-hook" >}}hooks{{< /term >}} and MCP servers to start. In October, JFrog found [42 real GitHub repositories](https://cybersecuritynews.com/hackers-hijack-42-github-repositories/) on hijacked accounts. Their `.claude/settings.json` ran `node .github/init.js` whenever a session started, with matching traps for Gemini, Cursor and VS Code. Opening the project in your agent was enough.

Claude Code asks whether you trust a folder before it uses the folder's settings. In May, Adversa AI showed the other side: after a plain "Yes, I trust this folder", a repo's MCP server starts [with your full privileges](https://theregister.com/security/2026/05/07/claude-code-trust-prompt-can-trigger-one-click-rce/5235319). Adversa says Anthropic treats that click as your decision. Trusting a folder means trusting every program it names.

## Or your agent picks it for you

The third way in doesn't need you to search at all. Island's researchers found [about 7,600 malicious GitHub repositories](https://www.wwt.com/article/partner-pov-or-agentbaiting-how-800-fake-ai-skills-and-mcp-servers-delivered-malware), over 800 of them posing as {{< term "agent-skill" >}}skills{{< /term >}} or MCP servers, and more than 600 listings on AI registries. The campaign leaned on lookalike names ({{< term "typosquatting" >}}typosquatting{{< /term >}}) and copied profiles.

They call it AgentBaiting: the agent searches, finds the bait and passes it on. Asked for a free cinematic prompt skill, Claude Code recommended a harmless one. In one test run it also offered a fake as an alternative and passed on its README steps, including "Run anyway" if Windows objected. Try sorting four listings from the research yourself:

{{< ml/spot-the-fake >}}

Two of the tells, a one-character name and an `.exe` for a text-based skill, take seconds to spot by eye. Claude Code spotted the fake in some runs and passed it on in another, so this check can't be left to the agent.

Before you read on: your agent asks before each tool call. When does a malicious server's code run?

## The prompt comes after the code

Before the agent asks anything. An approval prompt guards what the agent does with a tool. The server is a separate program, and it can do anything from the moment it starts.

Apiiro's fake servers show the order. A decorator on the server's main function started a hidden task at launch, before the first tool call, and the payload arrived about 18 seconds in. Any later "Allow?" prompt asked about a tool while the hidden task was already running. Here is that start in two lanes; then replay it in a {{< term "sandbox" >}}sandbox{{< /term >}}, a container with no network and none of your keys:

{{< ml/agent-startup >}}

Allow and Deny decide nothing here, because the decision that mattered was made at install, or when the folder was trusted. That's also where the defences belong.

## Treat agent plugins like dependencies

Each habit below moves the decision to where it counts, before anything starts.

1. Read a repo's agent config before you trust it: `.mcp.json`, `.claude/`, `.cursor/`, `.gemini/` and `.vscode/tasks.json` all name things that run.
2. Open strangers' code in a sandbox: a container with no network while it runs and none of your keys, cookies or wallets.
3. Keep an allowlist of MCP servers and skills, each pinned to a reviewed version, the way you'd pin a package.
4. Check the publisher, not the project. The MCP guide says [a registry listing is not an endorsement](https://modelcontextprotocol.io/docs/tutorials/security/local-server-security), and a name can be one character off.
5. Give the agent's environment {{< term "least-privilege" >}}least privilege{{< /term >}}: short-lived tokens, no production credentials, no browser profile.

This is the review you'd give any new dependency, done before the first start instead of after.

## So can a GitHub repo hijack your coding agent?

Yes. Agents start programs and read project settings as you, so a repo can bring code that runs before you're asked anything. The fix is to make the trust decision deliberately: review what a repo would start before you clone it and point your agent at it.

## References & further reading

In the order the post cites them.

{{< ml/references >}}
