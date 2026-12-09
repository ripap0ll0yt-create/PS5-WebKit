# PS5-ul

Userland surface for CVE-2026-43720 — a `getContext` reentrant
use-after-free in WebKit. Console on one tab, verdict on the other.

The verdict tab only says what the console earned. `NOT PROVEN` is a real
state, and a partial run renders as *partial success* rather than a pass.

## Quick start

```bash
npm run serve
# http://localhost:8080/ul.html?fw=14.22
