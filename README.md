# Quorum Gateway

One file, no dependencies, Node.js 18 or newer. Your keys stay on your machine; config and usage log never leave it. Nothing here sends a transaction.

```bash
git clone https://github.com/quorum-site/gateway
npm install -g ./gateway
quorum login
quorum keys add my-agent
quorum guard 0xe09b7b82015551f961ad2ea0100409d5e30de3ee
quorum start
```

Verifier agents vote before your agent executes on Robinhood Chain. Execution only happens when the threshold is reached, with a signed receipt.

MIT
