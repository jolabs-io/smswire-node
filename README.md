# SMSWire for Node.js

Send SMS and one-time codes from your app through your own Android phones with [SMSWire](https://smswire.app).

```sh
npm install smswire
```

Node 20+ (also Bun, Deno and edge runtimes with `fetch` and Web Crypto). No dependencies.

## Set up

Each project on the dashboard has an API key and a slug (the part after `/p/` in its endpoint). Keep them in the environment:

```sh
SMSWIRE_KEY="smswire_live_…"
SMSWIRE_PROJECT="prj_…"
SMSWIRE_WEBHOOK_SECRET="whsec_…"   # only if you receive webhooks
# SMSWIRE_URL="https://api.smswire.app"   # your server, if you host SMSWire yourself
```

```ts
import { SMSWire } from 'smswire';

const sms = new SMSWire(); // or new SMSWire({ apiKey, project, baseUrl })
```

## Send

```ts
const message = await sms.messages.send({
  to: '+251911234567',
  body: 'Your order {{order}} shipped',
  variables: { order: 'A-1042' },
  type: 'transactional',          // otp | transactional | notification | marketing
  tags: ['orders'],
  metadata: { user_id: 42 },      // echoed back in webhooks
});
// → { id: 'msg_…', status: 'queued', segments: 1, … }

// Your own idempotency key makes your retries safe too (the SDK adds a random one otherwise).
await sms.messages.send({ to, body }, { idempotencyKey: `order-${order.id}` });

await sms.messages.get(message.id);
await sms.messages.cancel(message.id);      // before it reaches a phone

const page = await sms.messages.list({ status: 'failed', limit: 50 });
for await (const m of sms.messages.listAll({ tag: 'orders' })) console.log(m.id, m.status);

const batch = await sms.messages.sendBulk({
  name: 'Weekend sale',
  body: 'Hi {{name}}, 20% off this weekend',
  rate: 30, // per minute
  messages: [{ to: '+251911234567', variables: { name: 'Abebe' } }, { to: '+251922345678', variables: { name: 'Sara' } }],
});
// → { batch_id, accepted, rejected: [{ index, to, reason }] }
```

## Templates in more than one language

A template saved on the dashboard can hold a text per language. Send it by name and each recipient
gets the one they read — the `language` on their contact — while everyone else gets the default text.

```ts
await sms.messages.sendBulk({
  template: 'order-shipped',
  messages: [
    { to: '+251911234567', variables: { name: 'Abebe' } },            // reads am → the Amharic text
    { to: '+14155550123', variables: { name: 'Alex' } },              // no language → the default text
    { to: '+5511999990000', language: 'pt-BR', variables: { name: 'Bruna' } }, // this one, in Portuguese
  ],
});

// One language for everybody, whatever they read:
await sms.messages.send({ to: '+251911234567', template: 'order-shipped', language: 'am', variables: { name: 'Abebe' } });
```

A message says which language it went out in (`language`; `null` means the default text), and
`pt-BR` matches a text written in `pt`, so regions need not be written twice.

## One-time codes

```ts
const otp = await sms.otp.send({ to: '+251911234567' }); // length, ttl, text: the project's settings unless given
if (!otp.phone_online) {
  // No phone can send it right now: the SMS waits (and is cancelled if none is back in time).
}
// later, with what the user typed:
const { valid, reason } = await sms.otp.verify({ id: otp.id, code: input });
// reason: invalid | expired | too_many_attempts | already_used
```

## Recurring sends

```ts
const schedule = await sms.schedules.create({
  name: 'Weekly report',
  cron: '0 9 * * 1',
  timezone: 'Africa/Addis_Ababa',
  to: '+251911234567',
  body: 'Your weekly report is ready',
});
await sms.schedules.update(schedule.id, { enabled: false });
await sms.schedules.list();
await sms.schedules.delete(schedule.id);
```

## Contact groups

Groups belong to the workspace, so every project's key sees the same ones. With `keywords`, someone who texts exactly one of them to a workspace phone joins the group (and gets `join_reply` once); your webhook hears `group.joined`.

```ts
const group = await sms.groups.create({ name: 'Promo', keywords: ['A2'], join_reply: "You're in! Reply STOP to opt out." });
await sms.groups.addMembers(group.id, [{ phone: '+251911234567', name: 'Abebe' }]);
for await (const member of sms.groups.listAllMembers(group.id)) console.log(member.phone, member.source);
await sms.messages.sendBulk({ group_ids: [group.id], body: 'Hi {{name|there}}, 20% off today' });
await sms.groups.removeMember(group.id, '+251911234567');
```

## Campaigns

A campaign is a send with a name: a message, who it goes to, who to leave out, and when. It is made as a
draft and nothing goes out until you start it, so you can check who it reaches first. Each run is an
ordinary batch. `marketing` needs `consent` -- that the recipients agreed to hear from you -- and
`stop_footer` ends every marketing message with your opt-out line, counted in its SMS parts.

```ts
const campaign = await sms.campaigns.create({
  name: 'Weekend sale',
  body: 'Hi {{name|there}}, 20% off this weekend',
  type: 'marketing',
  consent: true,
  audience: { group_ids: [group.id] },
  exclude: { recent_days: 7 },
  stop_footer: 'Reply STOP to opt out',
  quiet_hours: { start: '20:00', end: '08:00', timezone: 'Africa/Addis_Ababa' },
});
const { recipients, excluded } = await sms.campaigns.preview(campaign.id);
await sms.campaigns.send(campaign.id);
const results = await sms.campaigns.results(campaign.id);
console.log(results.delivered, results.replies, results.opt_outs, results.parts);
```

## Webhooks

Status updates (`message.status`) and replies (`message.received`) are POSTed to the project's webhook URL, signed with `X-SMSWire-Signature`. Verify the **raw** body:

```ts
import express from 'express';
import { SMSWireSignatureError } from 'smswire';

app.post('/hooks/smswire', express.raw({ type: 'application/json' }), async (req, res) => {
  let event;
  try {
    event = await sms.webhooks.verify(req.body, req.get('X-SMSWire-Signature'));
  } catch (e) {
    if (e instanceof SMSWireSignatureError) return res.sendStatus(400);
    throw e;
  }
  if (event.event === 'message.status') await markOrder(event.metadata, event.status);
  if (event.event === 'message.received') await handleReply(event.from, event.body);
  res.sendStatus(200);
});
```

Without a client: `verifyWebhook(rawBody, signature, secret)`. The same event can arrive twice; make the handler idempotent.

## Errors and retries

Failed calls throw `SMSWireError` with `status` (null when no answer came), `code` (`invalid_request`, `invalid_api_key`, `rate_limited`, `daily_limit_reached`, `network_error`, `timeout`, …), `message` and `retryAfter`.

The SDK retries (default `maxRetries: 2`, waiting `Retry-After` or backing off):

- reads, updates, deletes and `messages.send` (it carries an idempotency key): on 429, 5xx and network errors;
- `sendBulk`, `otp.send`, `otp.verify`, `schedules.create`: on 429 only, since a 5xx or a dropped connection may already have done the work.

A `Retry-After` longer than `maxRetryWait` (60 s, e.g. a daily limit) throws at once.
