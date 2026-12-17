# HugCoops Home Boarding

Runs on the free plans of Cloudflare Workers and KV. You need Node.js installed.

## Deploy (in this folder)
1. `npx wrangler login`
2. `npx wrangler kv namespace create CALENDAR` and paste the id into `wrangler.jsonc`. If it offers to add it for you, keep the binding name `CALENDAR` and remove the placeholder entry.
3. `npx wrangler deploy`
4. `npx wrangler secret put ADMIN_PASSWORD` (use a long, unique password)

## Update the calendar
Visit `/admin`, log in, tap dates, press **Save changes**. Changes can take a minute or so to show everywhere.

## Before going live
- Replace the example email and phone number in `public/index.html`.
- Replace the example testimonials with real ones (publishing invented reviews is unlawful in the UK), then remove the "Example testimonials" line.
- Add your photo as `public/hero.jpg` (portrait works best).
- Consider adding your licence number and issuing council beside the licence badge.
- Run `npx wrangler deploy` again after any edit.
