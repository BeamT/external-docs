---
title: Reset Your Duo
product: home
stage: [service]
order: 220
summary: Factory reset your Duo with the pull string, for a new owner or when Focal Support asks.
version: "1.0"
updated: "2026-12-01"
---

<!--
DRAFT FOR REVIEW. Source: Notion "Setup Mode and reset gestures, LED patterns and
Setup Network name confirmed" (2026-12-01) plus Loren's pasted factory reset text.
Hold times are starting values tuned on hardware; re-check esp32/include/input/gesture_timing.h.
Remove this comment once confirmed.
-->

Factory reset removes the Duo's saved WiFi settings and unlinks the Duo from your account. Use it when you're passing the Duo to a new owner, or when Focal Support asks you to. To keep using it afterward, set it up again with [Setup & Control]({{ site.baseurl }}/home-setup-control/).

## On this page

- [Reset your Duo](#reset-your-duo)
- [Cancel a reset](#cancel-a-reset)
- [Still stuck?](#still-stuck)

## Reset your Duo

{% include step.html number="1" title="Hold the string until the lights blink red" body="Pull the string down and hold it for about 15 seconds. The lights turn white, then pulse blue. Keep holding until they blink red, fast, then let go." after="If you let go while the lights are blue, the Duo starts WiFi setup instead. Give the string a short pull to cancel it, then try again." %}

{% include step.html number="2" title="Wait for the countdown" body="The red blinking slows down for 5 seconds. Then the lights turn solid red and the Duo restarts." %}

## Cancel a reset

To cancel during the countdown, pull the string. The lights flash white and your settings are kept.

If you change your mind while the lights are blinking red, keep holding for 20 seconds or more. The lights go back to normal and letting go does nothing.

## Still stuck?

Contact Focal Support at [support@focalheat.co](mailto:support@focalheat.co).
