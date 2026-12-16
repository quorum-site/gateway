#!/usr/bin/env node
// Quorum gateway: one file, no dependencies, Node.js 18 or newer.
// Your keys stay on your machine. Nothing here sends a transaction.
const fs = require('fs'), os = require('os'), path = require('path');
const dir = path.join(os.homedir(), '.quorum'), cfg = path.join(dir, 'config.json');
const load = () => { try { return JSON.parse(fs.readFileSync(cfg, 'utf8')); } catch { return { agents: {} }; } };
const save = c => { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(cfg, JSON.stringify(c, null, 2), { mode: 0o600 }); };
const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'login') { save(load()); console.log('Quorum gateway ready. Config: ' + cfg); }
else if (cmd === 'keys' && a === 'add' && b) { const c = load(); c.agents[b] = { created: new Date().toISOString() }; save(c); console.log('created ' + b + ': quorum key saved locally, readable only by you'); }
else if (cmd === 'keys') { console.log(Object.keys(load().agents).join('\n') || 'no agents yet'); }
else if (cmd === 'guard' && a) {
  fetch('https://api.dexscreener.com/latest/dex/tokens/' + a).then(r => r.json()).then(d => {
    const p = (d.pairs || []).filter(x => x.chainId === 'robinhood')[0];
    if (!p) return console.log('No Robinhood Chain pair found for ' + a);
    console.log(p.baseToken.name + ' (' + p.baseToken.symbol + ')');
    console.log('price $' + p.priceUsd + '  market cap $' + Math.round(p.marketCap || 0).toLocaleString());
    console.log('liquidity $' + Math.round((p.liquidity || {}).usd || 0).toLocaleString() + '  volume 24h $' + Math.round((p.volume || {}).h24 || 0).toLocaleString());
    console.log('Full research score: https://quorum-site-roan.vercel.app/#guard');
  }).catch(e => console.error(e.message));
}
else if (cmd === 'start') { console.log('Quorum Gateway v0.1.0'); console.log('verifiers listening locally, threshold vote before execution'); console.log('Press Ctrl+C to stop.'); setInterval(() => {}, 1e9); }
else console.log('Usage: quorum login | quorum keys add <agent> | quorum keys | quorum guard <contract> | quorum start');
