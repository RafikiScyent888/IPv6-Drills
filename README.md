# IPv6 & EUI-64 Drills

**[Open the drills →](https://rafikiscyent888.github.io/IPv6-Drills/)**

Sixteen practice drills covering IPv6 addressing and EUI-64 conversion, for CompTIA A+ Core 1 and Network+
students.

There is no question bank. Every problem is built the moment it appears, from fresh random numbers.

---

## Why it works this way

Ever grind through a practice test, get every question right, then freeze on the real exam?

That happens because the bank became the lesson. Students stop converting addresses and start recognizing
questions. They remember that the third one was `fe80::1` — they never learned to *get* to `fe80::1`.

So this tool has nothing to remember. Two students sitting side by side see different problems. Run the same
drill fifty times and you get fifty different addresses. The only way through is the procedure itself, which
is the whole point.

**The method is the rock. Everything else is scaffolding.**

---

## What it drills

**Foundations**
- Hex → binary
- Binary → hex
- Spot the error — an address that breaks exactly one rule. Which one?

**Notation**
- Compress
- Expand

**Address types**
- Address type — global unicast, link-local, unique local, multicast, loopback
- Solicited-node multicast

**Prefixes & subnets**
- Find the prefix
- Last address
- Same subnet?
- How many subnets
- How many addresses

**EUI-64**
- MAC → interface ID
- MAC → link-local
- Interface ID → MAC
- Bit flip

Every track has a **Mix** button. There is also **Mixed — all sixteen** for review day.

---

## Wrong answers do the teaching

Getting it wrong is where the work happens, so a miss never just says *wrong*.

Every miss prints the full procedure with that problem's own numbers — the split, the insert, the bit flip in
binary, the regroup. Not a generic example. Yours.

And the common mistakes get named:

| What the student did | What it says |
|---|---|
| Inserted `ff:fe`, never flipped the U/L bit | *You skipped step 3* |
| Compressed, but not all the way | *Right address, not fully compressed* |
| Gave the prefix instead of the last address | *That's the first address* |
| Left the U/L bit flipped on a reverse | *The flip has to be undone too* |
| Answered in byte form, `fe:99:47:ff:fe:75:ce:e0` | Counted correct, with a note that IPv6 groups bytes in pairs |

A student who cannot see *which* step broke will guess at all three. Name the step and they fix it once.

---

## Using it in class

Have them work the problem on paper first, then check. The reference panel is collapsed on purpose — it
opens the flip table and the compression rules, and it will do the thinking for them if they open it too
early.

**Three drills are finite. Do not grade on them.**

- **Bit flip** has exactly 128 possible problems. There are only so many first bytes.
- Inside **Address type**, loopback is always `::1`, and multicast has 16 variants.

Those three build recognition speed, which is worth having. They are not assessments. The other thirteen are
effectively bottomless — compress and expand alone run past 10³⁵ distinct problems.

Nothing is stored, so scores reset when the page reloads. Streak and accuracy are there to push a student
through a session, not to grade one.

---

## Exam objectives

- **A+ Core 1 (220-1201)** — 2.5, 2.6: IP addressing, IPv6, APIPA and link-local
- **Network+ (N10-009)** — 1.4, 1.7: IPv6 addressing concepts, prefixes, SLAAC and Neighbor Discovery

---

## Technical

One self-contained HTML file. No external requests, no CDN, no build step, no server, no browser storage.

That is deliberate. It runs on a locked-down school network, it runs with the wifi off, and it will still run
in five years when whatever library it might have depended on is long gone.

- Keyboard driven — `Enter` checks, `Enter` again advances
- Readable down to a 390px phone
- Prints clean for a paper handout
- The whole palette is six CSS variables at the top of the module, if you want it in different colors

**To run it locally:** download `index.html` and open it in any browser. That's it.

**To embed it elsewhere:** the module is namespaced under `.v6d` with all its JavaScript in an IIFE, so it
can be dropped into an existing page without colliding with what's already there.

---

## Disclaimer

Independent study aid, built for classroom use. Not affiliated with, endorsed by, or sponsored by CompTIA®.
CompTIA®, A+®, and Network+® are registered trademarks of CompTIA, Inc.
