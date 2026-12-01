# Week of Mon 30 Nov – Sun 6 Dec 2026

**The argument every post is making:** you can prompt your way to an app. You'll
do better hiring me. Written for businesses, studios and companies — with the
plain-English posts there so a normal person can follow along.

Single posts, not threads. Premium length, but the **first ~280 characters are
above the "Show more" fold** — that part has to work alone.

**Rules:** no hashtags. Links in a reply. No results claimed, because there are
none. Projects: Acag (hair stylist booking AI) and Sagora (farmer payments).

> **Naming:** Sagora may be named. The payment provider may **not** — write
> "our payment provider" / "the provider". Confirmed 1 Dec.

---

# MONDAY — struggle → shift → insight

### Theme · shot: `mon-01`
```text
I built an AI sales agent for social media sellers.

Then I deleted most of it.

"Anybody selling anything" sounds like a big market. In practice it means you can't build anything specific. What's the price? Depends. What should it ask? Depends. Every feature turns into a setting, and a product made of settings isn't a product.

So I narrowed it to one job: hair stylists.

Price per inch. Braid size. A portfolio to match a screenshot against. Opening hours per weekday.

None of that is buildable for "sellers". All of it is obvious for stylists.

99 files changed. The product got smaller and finally started working.
```

### Just the thing · shot: `mon-02`
```text
This whole app only exists because I stopped trying to build it for everybody.
```

### Quick value
```text
"Niche" isn't a marketing word. It's an engineering one.

"Sellers" can't have price-per-inch.
"Hair stylists" can.

Who it's for decides what you're able to build. Pick wrong and you spend six months building settings.
```

---

# TUESDAY — what I'm building

### Theme · shot: `tue-02`, or the recording `tue-01`
```text
A client sends a screenshot of a hairstyle she saw on Instagram.

15 seconds later the assistant has matched it against the stylist's own portfolio, priced it from her own price list, and asked the one question that style actually needs.

Small, medium or large?

That last part is the bit people miss. Answering "how much?" isn't one reply, it's a conversation — the price depends on length, on size, on whether hair is included. A stylist has that conversation thirty times a day in her DMs, and it's eating her afternoons.

The interesting engineering isn't the chat. It's everything the chat isn't allowed to decide.
```

### Just the thing · shot: `tue-03`
```text
"How much for this?" is the most answered question in a stylist's DMs.

This answers it from her own price list. Not a guess, not a range. Her prices.
```

### Quick value
```text
"Agent" just means the model can do things, not only say things.

Mine can search a portfolio, price a style, check a diary and open a checkout.

A chatbot talks. An agent acts.

Most things being sold to you as an AI agent are chatbots.
```

---

# WEDNESDAY — teach one part of the process

### Theme · shot: `wed-01` (manual)
```text
The AI in my app is never told the lowest price it's allowed to accept.

The stylist sets a private floor — 15% off, say, so a $70 style can go to $60 and no further. The obvious way to build that is to put the floor in the system prompt and tell the model to respect it.

An AI will write that version for you quite happily. It's also wrong, three times over.

It shouldn't be deciding what someone pays. That's money, not a judgement call.

Anything in a prompt can be pulled back out by the person chatting with it. The floor is the one number that must never leak.

And code does arithmetic right every single time. A model mostly does. Mostly isn't good enough for a price.

So the server owns all of it. The model runs the conversation. It never sees the floor.
```

### Just the thing · shot: `wed-02`
```text
The model talks to the customer.

The server decides what the customer pays.

Two different jobs. Most AI app bugs are just these two getting mixed up.
```

### Quick value
```text
"System prompt" = the instructions a model gets before the conversation starts.

People treat it like a vault. It isn't one.

Assume anything you put in it can be read by the person you're chatting with. Put your secrets anywhere else.
```

---

# THURSDAY — trending topic + take

### Theme · shot: `thu-01`
```text
You can prompt your way to a working app now. That's real, and I use these tools every day.

Here's what prompting doesn't get you.

It doesn't tell you the discount floor must never touch the prompt.

It doesn't tell you that two customers can both pay for the same slot unless a database lock stops them.

It doesn't tell you your free database pauses after a week and takes your live demo down with it.

An AI will write every one of those bugs into your app, confidently, and the app will look like it works.

The code was never the expensive part. Knowing which version is wrong is.
```

### Just the thing · shot: `thu-02`
```text
Two people can't book the same slot in my app.

Not because I asked the model nicely. Because Postgres won't allow it.
```

### Quick value
```text
"Tool calling" = the model can't actually do anything itself. It asks your code to.

It says "check if 2pm is free."
Your code checks. Your code answers.

The model never touches your database. If someone tells you their AI "connects to" your systems, this is what they mean.
```

---

# FRIDAY — something that didn't work

### Theme · shot: `fri-01` (manual)
```text
I built the whole thing for a hackathon and never submitted it.

Deadline was the 12th. I had the 15th in my head. Found out on the 16th.

My last commit was the 6th. I finished six days early and still missed it.

I verified everything in that app. The payments, the prices, the booking logic, the race condition on two people grabbing the same slot. All of it checked properly.

I never once checked the date.

The lesson isn't "be organised". It's that I was rigorous about the part I found interesting and sloppy about the part I'd already decided I knew. That's a much easier mistake to make than people admit.

Deadline goes in the calendar the day I decide to enter now. Before any code.
```

### Just the thing · shot: `fri-02` (manual)
```text
Finished six days before the deadline.

Missed it anyway.
```

### Quick value
```text
Put the deadline in your calendar the day you decide to enter. Not the day you start building.

I'm not telling you this as a tip.

I'm telling you because I didn't.
```

---

# SATURDAY — one real day

### Theme
> ⚠️ **[NEEDS JOSEPH]** Still not written. This slot is "one real day" and needs
> something true about *this* week — where you worked, what time you started,
> what broke, the power situation, what you were doing when you found out about
> the deadline. Three or four lines and I'll write it.

### Just the thing
> **[NEEDS JOSEPH]** — depends on the day above.

### Quick value
```text
"Context window" = everything the model can see at once. Your prompt, the whole conversation, all of it.

It's not memory. It's a desk.

When it fills up, things fall off the edge — and the model won't tell you which things.
```

---

# SUNDAY — recap

### Theme · shot: `sun-01` (re-seed the DB first)
```text
Two things I was reminded of this week.

One: narrowing a product is an engineering decision, not a marketing one. Going from "social media sellers" to "hair stylists" is what made the features possible. Before that I was building settings. After it I was building a product.

Two: most of the work in an AI app is deciding what the AI isn't allowed to do. The pricing, the discount floor, the booking conflicts — all of that sits in code the model never touches. The model handles the conversation, which is the part it's genuinely good at.

The chat is the easy bit. The boundaries are the job.
```

### Just the thing · shot: `sun-02` (manual)
```text
Five commits. One of them deleted a third of the app.

That was the good one.
```

### Quick value
```text
"Model fallback" = a second model you switch to when the first one fails.

Mine hit a free tier limit mid-build and the chat just went silent. No error. Nothing.

If your app dies when one API says no, it isn't finished.
```

---

# THE HIRING POSTS

These make the argument most directly. The first one is the strongest thing you
have — it's a client watching you handle something going wrong.

### Cleared to post · Sagora named, provider not
```text
Sagora lets farmers pay online and pays providers out.

Last week I spent a day proving our payment provider's test mode doesn't work. Not guessing. Proving.

Fresh test token with every service and every role they offer. Live token commented out. A diagnostic pointed at three endpoints.

All three refused. 403, "Test mode is not supported for this endpoint."

Not just checkout — a plain read of an account balance was refused too. So it was never a permissions problem, which was the obvious thing to blame and the wrong one.

Their own docs describe a test token as "only processes simulated transactions."

An AI agent will write you that integration in a minute. It will not tell you the sandbox you're building against is a dead end.
```

### Cleared to post
```text
The most useful thing I did on Sagora this month was prove a problem wasn't ours.

Payments weren't going through in test mode. Could have been our integration, our token, our scopes. Three plausible suspects, all of them us.

Ruled out all three, with dates and screenshots, and produced a page showing exactly which calls were refused and what the provider said back.

Nobody puts "spent a day proving it isn't our fault" on an invoice. It's often the most valuable day of the month.
```

### No permission needed
```text
AI writes the code now. Fine. I use it every day and I'm not going back.

What it doesn't do is tell you that you've built the right thing.

It'll write you an app where the AI decides the discount. Where two customers can book the same slot. Where the whole thing goes down because a free tier paused.

Every one of those apps demos beautifully.

You find out which version you've got when a customer is holding the phone.
```

### No permission needed
```text
If you can prompt your way to an app, do it. Genuinely.

Hire someone when the thing starts touching money, bookings, or data you can't lose.

Not because you can't build it. Because those are the parts where "looks like it works" and "works" are different things, and you won't find out which one you have until it matters.
```

---

# SPARES

```text
A failed AI reply left an empty message saved in the conversation.

Every prompt after that quietly carried it.

One failure, poisoning everything downstream. Those are the bugs that take longest to find, because nothing is broken — it just slowly gets worse.
```

```text
My free model quota ran out halfway through building.

The assistant didn't error. It just stopped answering.

Now it says "wait a minute and send that again" and switches to a backup model.

Silence is the worst failure state. Users don't report it, they just leave.
```

```text
Retries wrap the original error.

So the status code you're checking for isn't where you're looking. It's one level down, in the last attempt.

Spent longer on that than I'd like to admit.
```

```text
Free tier Postgres pauses after a week of no traffic.

Came back to my own live demo returning 500 on every page that touched the database.

The landing page still loaded perfectly. That's what made it confusing, and that's exactly how a client finds it before you do.
```

```text
It only offers you an appointment time if the whole appointment fits before closing.

Sounds obvious. It's the kind of thing a model will cheerfully get wrong and a few lines of code will always get right.

That's the whole trick: work out which is which.
```
