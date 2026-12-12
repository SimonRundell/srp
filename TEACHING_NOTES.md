# Teaching Notes: Uncle Bob's SRP Workshop

These notes are written for anyone delivering this lesson who doesn't have a
software development background — for example a cover teacher, a new
colleague, or a teacher more confident with the rest of the specification
than with this particular topic. No prior knowledge of coding principles is
assumed.

---

## 1. The concept in plain English

**The Single Responsibility Principle (SRP)** says: *a function (or class)
should do one job, and should have only one reason to change.*

Three analogies that land well with students:

- **A job description.** A receptionist answers phones and greets visitors.
  If they were also the accountant, the IT support desk, and the cleaner,
  one bad day in any of those jobs would stop the phones being answered too.
  Separate jobs mean one going wrong doesn't take everything else down with
  it.
- **A kitchen.** One chef who takes orders, cooks, washes up, *and* serves
  is a bottleneck and a single point of failure. A kitchen with a chef, a
  waiter and a dishwasher each doing one job is faster, and if the
  dishwasher breaks, the chef can still cook.
- **A Swiss Army knife vs. a toolbox.** The knife is "clever" because it
  does everything, but each tool in it is a worse version of the dedicated
  tool. A toolbox of single-purpose tools is easier to use, easier to
  repair (replace the one broken tool, not the whole knife), and easier to
  hand to someone else ("just use the screwdriver").

**What SRP is *not*:** it does **not** mean "every function must be one
line long," and it does **not** mean "more functions is always better."
A function that does one coherent job — even a long one — is fine. The test
is whether you need the word "and" to describe what it does
(*"it calculates the total **and** prints a receipt **and** saves to a
file"*), not how many lines it has. This is the single most common student
misconception — watch for it in the Stage 4 independent task, where
students sometimes split a function further than it needs to go.

---

## 2. Who is "Uncle Bob," and why is he in this app?

"Uncle Bob" is the nickname of **Robert C. Martin**, a well-known software
engineer and author of *Clean Code* and *Agile Software Development,
Principles, Patterns, and Practices* — the book where the Single
Responsibility Principle was formalised as the first of the five "SOLID"
object-oriented design principles. He's a well-known figure in the industry
and in computer science education, hence the mascot. The app isn't
affiliated with him; it's just using the name/persona as a familiar,
friendly face for the concept, the way a textbook might use a recurring
cartoon character.

You don't need to teach the rest of SOLID for this lesson — SRP (the "S")
stands alone perfectly well. If you want to extend into the other four
principles later, a companion project (`solid-quest`) covers all five, but
that's a different, separate activity to this one.

---

## 3. Why this matters for the course

This sits under the "writing maintainable, well-structured code" strand of
the specification. Markers and employers both look for evidence that
students can recognise and fix code that is hard to read, hard to test, or
hard to change — SRP is the single most teachable, most visible version of
that skill, because the "before" and "after" are so clearly different.

The lesson (and this app) builds toward three things the written workbook
task asks for:

1. **Define SRP** in the student's own words.
2. **Identify** which parts of a function are separate responsibilities.
3. **Refactor** — split the function up *without changing what it does*.

That third point is worth stressing to students explicitly: a refactor is
not a rewrite. The output must be identical before and after. If a student
"refactors" and the program now does something different, that's a bug, not
an improvement.

---

## 4. Quick vocabulary glossary

| Term | Plain meaning |
| ---- | ------------- |
| **Responsibility** | One coherent job a function does (e.g. "work out a total," not "work out a total and show it on screen") |
| **Refactor** | Changing the *structure* of code without changing its *behaviour* — same inputs must still produce the same outputs |
| **Pure function** | A function that only takes inputs and returns an output — it doesn't `print()`, read files, or depend on anything outside itself. Easy to test because you just check: same input, same output |
| **Impure function** | A function that has a *side effect* — printing, writing a file, reading `input()` — as well as (or instead of) returning a value. Harder to test because you can't just check a return value |
| **Coupling** | How tangled two pieces of code are. Highly coupled code is hard to change one part of without breaking another |
| **Unit testing** | Testing one function in isolation. Much easier when that function is pure and has a single job |

---

## 5. Walkthrough of the app, stage by stage

The app is self-contained and the content matches the lesson slides exactly,
so you can run it as a whole-class follow-along (projector, go stage by
stage together) or let students work through it individually/in pairs at
their own pace. Suggested approach below assumes the latter, matching the
timings on the original slides.

### Stage 1 — Spot It
Shows the messy `process_order` function and three reflection questions.
**This stage is discussion, not scoring** — there's nothing to click to
"complete" it beyond reading and talking. Use it as a 3–5 minute
think-pair-share before moving on.

> **Talking points if discussion stalls:**
> - *"How many different jobs is this function doing?"* — expect: working
>   out a total, applying a discount, printing, saving to a file (four).
> - *"What happens if the file-saving part breaks?"* — expect: the whole
>   function might crash or exit before the receipt is even printed, even
>   though the maths was fine.
> - *"What if we want to reuse just the discount logic?"* — expect:
>   currently impossible without copying the whole function; the discount
>   code is glued to printing and file-saving.

### Stage 2 — Sort It (scored)
Students select a line of code, then click the function it belongs in
(`calculate_total`, `apply_discount`, `print_receipt`, `save_order`). Wrong
attempts shake and flash red but don't cost the chip — they can retry
immediately. This is self-marking: a student who finishes has, by
definition, correctly identified all four responsibilities. You don't need
to check this stage's accuracy by hand.

### Stage 3 — See It
A before/after reveal and a "why it matters" checklist (harder to debug /
test / reuse / fragile → one job / testable / reusable). Good moment to
pause and ask students to explain *in their own words* why the "after"
version is better — this maps directly onto the written workbook task's
"explain how their refactor improves maintainability" requirement.

### Stage 4 — Apply It (scored, independent)
The same mechanic, but now on `register_user`, **with no scaffolding** —
this is the "can you do it without being told the function names" check.
Worth knowing before you circulate: `register_user` contains an **impure**
function (it mixes validation, "encryption" — actually just reversing the
string, which is a nice discussion point about *real* encryption vs. this
toy example — file-writing and printing all together), so some students may
try to split it differently to the four buckets the app expects
(`validate_password`, `encrypt_password`, `save_user`,
`confirm_registration`). That's fine as a classroom discussion — there's
more than one *reasonable* way to divide responsibilities in real code; the
app's four buckets are one valid split, not the only possible one. If a
student argues for a different grouping and can justify it, that's evidence
of understanding, not something to mark wrong.

### Stage 5 — Certified
Confetti, score, and the closing exit-ticket question: *"Why should a
function only have one responsibility?"* This is **deliberately ungraded**
in the app — it's framed as a discussion/workbook prompt, not something the
software marks. See the model answer below.

---

## 6. Model answers / answer key

Keep these to hand if you're not confident improvising on the topic.

**Research Task discussion (why is smaller, modular code easier to debug?):**
- Smaller scope of error — a bug can only be in the one small function you're looking at
- Easier isolation — you can test or run one function without the rest of the program
- Reduced side effects — a change to one function is less likely to accidentally break another
- Improved readability — a reader can understand one short function fully, rather than holding a long one's whole state in their head

**Stretch task discussion (how does SRP support unit testing?):**
- Smaller functions are easier to test individually
- Fewer dependencies — a pure function doesn't need a database, a file, or user input to test
- Less setup required for each test
- Clear inputs → clear outputs, so a test is just "does this input give this output?"

**Exit ticket model answer (why one responsibility per function?):**
*A function with one job is easier to read, easier to test on its own,
easier to fix without breaking something else, and easier to reuse
elsewhere in the program. A function with several jobs mixed together means
a single bug report could be caused by any of them, and a single change
risks breaking all of them at once.*

---

## 7. Running it in the room

- **No login, no accounts, nothing to set up.** Students just open the link
  in a browser.
- **Nothing is submitted through the app.** The workbook evidence (the
  screenshot of the messy function, the screenshot of the refactor, and the
  150-word written explanation) described on the lesson slides still needs
  to happen separately — in OneNote, a Word document, or wherever your
  workbook normally lives. Treat this app as the practice/discovery step,
  not the assessed artefact.
- **Nothing is saved per student.** Only a single best-score number
  persists in that browser (for a bit of "beat your score" motivation on a
  shared or BYOD device) — there's no way to see who got what, and no data
  leaves the device. If you want evidence of completion, that has to come
  from the workbook task, not the app.
- **A student can always refresh and start over** from Stage 1 — there's no
  way to get stuck or lock yourself out.
- Runs in any modern browser, phone/tablet included, no app install needed.

---

## 8. If something looks broken

- **Chip won't select, or bucket won't accept it:** make sure a chip is
  selected (it gets a highlighted border) *before* clicking a bucket — the
  buckets are greyed out/disabled until something is selected.
- **Score looks "wrong" after a wrong attempt:** wrong attempts never
  subtract points or remove the chip — the score only ever goes up. If a
  number looks off, it's almost certainly from an earlier attempt, not a
  bug.
- **Wants to reset and try again from nothing:** refreshing the page
  resets the current run; to also clear the saved best score, open the
  browser's developer console and run
  `localStorage.removeItem('srpRefactorLab_progress')`, or simply use a
  different/incognito browser window.
