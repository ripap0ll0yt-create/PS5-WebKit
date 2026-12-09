# Verdict semantics

Three states, and the difference between them is the whole point of the surface.

| state | means | earned by |
| --- | --- | --- |
| `PASS` | observed, this run | a readback that matched a value we wrote |
| `NOT PROVEN` | not attempted or not reachable | no stage produced evidence either way |
| `FAIL` | attempted, did not hold | a write that did not read back, or no alias |

`NOT PROVEN` is not a soft `FAIL`. A run that leaks, writes and scans but never
dispatches through a fake object is a **partial success** — the top-line says
`R/W demonstrated`, the bottom line says `Fake-object dispatch NOT PROVEN`.

Rules:

1. Never promote `NOT PROVEN` to `PASS` on the strength of a neighbouring stage.
2. Every `PASS` needs a matched roundtrip, not a non-throwing call.
3. The top-line chip is derived, never set by hand: `fail == 0 && pass == all`
   is Full success, any fail with any pass is Partial, all-fail is Failed.
