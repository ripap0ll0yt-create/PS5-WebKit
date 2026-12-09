# Firmware notes

## Supported

| fw | alias | 455 | 473 | 547 | sysent 677-820 |
| --- | --- | --- | --- | --- | --- |
| 13.60 | yes | safe | works | struct | — |
| 14.22 | yes | safe | works | struct | unverified |
| 14.23 | yes | kills loader | -1 | -1 | all -1 |

`14.00`–`14.20` are undrived: the surface will run and label them as such.

## 14.23 constraints

- `455 thr_new` kills every loader shape observed so far. Keep it out of
  `SYS_SAFE`.
- `473 mincore` and `547 query_mem_prot` return `-1`; route capability checks
  through `movPtrRax 0x660000` instead.
- Kernel image is dense (130 MB) versus 14.22's 102 MB with only 45.4 MB
  audited — offset sweeps cost roughly 2.9x more there.

## Adding a firmware

1. `exploit/profiles/<id>.js` — copy 14.22, set `sysent`, `movPtrRax`, caps.
2. Register it in `exploit/profiles/index.js`.
3. Add a row to `docs/FIRMWARE.md` and the host.html capability table.
4. Leave `known: false` in the userland `FWDB` until a capture lands in the
   ledger with `PASS`.
