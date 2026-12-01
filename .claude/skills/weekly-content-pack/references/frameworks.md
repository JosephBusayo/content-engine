# Frameworks

## Why he posts — read this before anything else

**The job of this account is to make a business think: we should hire him.**

The argument, in his words: you can prompt your way to an app, but you'll do
better hiring me. Not anti-AI — he builds with AI agents every day and defends
them publicly. The claim is narrower and harder to argue with:

> AI has closed the gap on *writing code*. It has widened the gap on everything
> else — knowing what to build, where the logic belongs, what breaks in
> production, and which vendor is lying to you.

**Target reader:** businesses, studios and companies who might hire him.
**Second audience:** regular people, for whom he makes this stuff plain.

Every theme post should leave a business owner with one of these thoughts:

- "I wouldn't have known to do that." → a decision with a real reason
- "That would have cost us weeks." → a failure he found and proved
- "Our dev never tells us this." → operational reality, said plainly

### What actually proves he's worth hiring

Rank evidence in this order. The top of this list is the whole account.

1. **A decision with a reason.** Not "I used Postgres" — "the discount floor
   never goes in the prompt, here's why." A model will happily write the
   insecure version. Knowing it must not exist is the job.
2. **A failure he found and proved.** Chasing a bug to a dated, verifiable
   conclusion, especially when the fault is someone else's. This is the single
   most persuasive thing on the account: it shows a client what he does when
   something doesn't work, which is what they're actually buying.
3. **Operational reality.** Free tiers that pause, cold starts, seeding, quotas.
   The things that make a demo fail in front of a customer.
4. **Plain explanation.** One term, explained through something he built. This
   is what serves the second audience, and it makes the first trust him.

### What does NOT prove it

- Tool round-ups and "10 AI tools you need". Anyone can write those.
- Generic AI commentary with no build behind it.
- Tutorials. He is not teaching people to replace him.
- Anything implying AI is useless. He doesn't believe it and his timeline
  contradicts it.

### The line to keep hitting

The model can write the code. It can't tell you the payment provider's sandbox
is broken, that the price floor must never reach the prompt, or that your free
database pauses after a week. **That gap is the product he's selling.**

## Length — he has X Premium

The 280 limit is gone. That does **not** mean write long.

- **Aim for 400–900 characters** for a theme post. Long enough to make a real
  point, short enough that someone reads it.
- **The first ~280 characters are still everything.** X collapses longer posts
  behind "Show more", so the visible part has to earn the click on its own.
  Put the hook and the sharpest line above that fold. Never let it open on
  setup.
- Quick-value and "just the thing" posts stay short. 100–300 characters. Length
  is for the theme post, not for everything.
- Still one post, not a thread. Still no "🧵", no "1/".
- Every post stands alone. Never reference an earlier post.

Run `node scripts/check-length.js <pack.md>` anyway — it reports the length of
every tweet and flags the first-280 fold, so you can see what's above it.

## Volume: 3 posts a day

1. **Theme post** — follows the weekly rotation below. One tweet.
2. **"Just the thing"** — a screenshot or short recording plus one line. No thread,
   no explanation. The artefact does the work.
3. **Quick value** — one AI term explained in plain English, a tool pick, or a
   workflow tip. Standalone tweet, occasionally 2–3.

Once leads come in, post them as social proof (with permission, anonymised if
needed). Build in public.

## Weekly rotation (theme post)

| Day | Slot |
|-----|------|
| Mon | A real struggle → the shift → the insight |
| Tue | What I'm building — feature, workflow, screenshot, behind the scenes |
| Wed | Teach one part of my process, or how I think about a problem |
| Thu | A trending topic + my take |
| Fri | Something that didn't work — tried, failed, fixed |
| Sat | One real day. Discipline, consistency, building from Ibadan |
| Sun | Recap — what I built, what I learned, what's next |

## Post skeleton (one tweet)

1. **Hook** — the first line. Specific, a number or a tension. It is the only
   thing most people will read.
2. **Substance** — two or three short lines. Not five. Cut until it hurts.
3. **Proof** — the screenshot or recording attached to the tweet.
4. **Close** — one line that lands it. Often just restating the point flatly.

No preamble, no setup, no "let me explain". Open on the sharpest thing you have.

A soft CTA ("building something like this? DMs open") goes on maybe one post a
week, not every post. In 280 characters it usually costs more than it earns.

## X rules

- Short lines. Break them up. White space is doing work.
- No hashtags at all.
- Links go in a reply, never in the tweet itself.
- The visual is attached to the tweet.
- 280 characters, verified with the script. Not estimated.

## Content lanes

What this account is about:

- **AI in plain English** — explain a term (agent, tool calling, system prompt,
  RAG, context window) *through something he built*, not as a generic explainer.
- **Tool picks** — better or cheaper options, occasionally free ones. Occasional,
  not the main theme.
- **Build breakdowns** — real projects, process, decisions, what broke. This is
  the client and startup magnet. Lean here.
- **Workflow tips** — how he actually uses AI agents day to day.

Not software-dev tutorials. Not design content.

## Who it's for

Founders and startups who might need a technical person, and regular people who
can't spend much and want more out of AI. Write so both can follow it — the
founder should think "this person could build my thing", the beginner should
think "I finally get what that word means".
