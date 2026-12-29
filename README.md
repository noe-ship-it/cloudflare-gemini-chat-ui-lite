# Cloudflare Workers + Gemini AI Agent Chat UI (Free Lite Starter)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20Free%20Tier-F38020.svg)](https://workers.cloudflare.com)
[![Gemini 2.5 Flash](https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4.svg)](https://aistudio.google.com)

A zero-dependency **AI agent chat backend + minimal UI starter** built for **Cloudflare Workers** (`$0/mo` free tier) and the **Google Gemini API**.

## Quick Start (3 Commands)
1. Get a free `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/apikey).
2. Add your Worker secret:
   ```bash
   npx wrangler secret put GEMINI_API_KEY
   ```
3. Deploy globally on Cloudflare's edge:
   ```bash
   npx wrangler deploy
   ```

## Want the Full Self-Learning Edge AI Agent Starter Kit?

This lite repo is the minimal starter for the **[Edge AI Agent Starter Kit](https://sefirah-digital-studio.noe-am.workers.dev)** (`$59` one-time), which adds:
- Polished dark-mode multi-turn AI Chat UI with **one-click "+ Teach preference" self-learning rule memory**
- Production CORS, error handling, health check endpoint, and `wrangler.jsonc` static-assets config
- Full commercial usage rights for SaaS & client deployments

**[Explore the Full Edge AI Agent Starter Kit →](https://sefirah-digital-studio.noe-am.workers.dev)**
