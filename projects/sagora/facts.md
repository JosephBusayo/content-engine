# Sagora — confirmed facts

Append-only. Every line carries a source. `[UNCONFIRMED]` must not be posted.

## What it is

- A platform where farmers pay online and providers get paid out. Reads a
  "segregated funds balance". — *source: his Claude session
  session_01B7mKapEToCEfVTUbSq7oe7, 30 Nov 2026*
- Payments run through **Monime**, a payment provider. Sagora calls four
  endpoint groups: `/v1/checkout-sessions` (POST, GET — opening a farmer's
  payment page), `/v1/payouts` (paying providers), `/v1/financial-accounts`
  (reading the segregated funds balance), `/v1/webhooks`. — *same session*

## The Monime test-mode finding

The strongest "worth hiring" story in any of his projects.

- **14 Nov 2026**, commit `5a8d6f0` recorded it the first time: paying online
  was offered while the token was a test one and could never work. Monime
  answered **403: "Test mode is not supported for this endpoint:
  '/v1/checkout-sessions'"**. — *dated, verbatim, in his own git history*
- **30 Nov 2026** he re-tested properly. Created a **fresh test token with every
  service and every role Monime offers**, commented out the live token, and ran
  a diagnostic against three endpoints.
- **All three refused, 403 `access_denied`:**
  - `GET /v1/financial-accounts` — "Test mode is not supported for this endpoint"
  - `POST /v1/checkout-sessions` — same
  - `GET /v1/checkout-sessions/{id}` — same
- So it was never specific to checkout, and never a scopes problem. **A plain
  read is refused too.** A token with every permission the provider offers
  cannot read a financial account in test mode.
- Monime's own description of a test token: *"Only processes simulated
  transactions."*
- He produced an evidence page, `monime-test-mode.html`, built phone-shaped
  because a wide render was unreadable at 360px.
- Commits `1554d92` and `1767756` were unpushed as of 30 Nov.

**Why this sells him:** an AI agent will happily write the Monime integration.
It will not tell you the provider's sandbox is broken, re-test with a
maximum-permission token to eliminate scopes as a variable, and hand you a
dated evidence page. That is the difference he is selling.

## Permissions needed before posting

- **[NEEDS JOSEPH] Is Sagora a client project, and may it be named?** Until he
  says yes, write the story without naming it.
- **[NEEDS JOSEPH] May Monime be named?** The finding is true, documented and
  his own experience, but it is a public claim about a company's product. His
  call, not mine.
- **[UNCONFIRMED]** Whether Monime has since responded or fixed it.
