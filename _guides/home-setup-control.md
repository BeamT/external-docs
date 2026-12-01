---
title: Setup & Control
product: home
stage: [operate]
operate_order: {home: 10}
order: 205
summary: Set up your Duo in the app, then control heat and move it with the pull string.
version: "1.0"
updated: "2026-12-01"
---

<!--
DRAFT FOR REVIEW. Deliberately short: the Focal Home app's own instructions are the
reference and can change, so this guide only covers what the app can't (the pull string). Source: Notion "Setup Mode and reset gestures, LED patterns and Setup
Network name confirmed" (2026-12-01) plus Loren's pasted WiFi setup and reset text.
Hold times are starting values tuned on hardware; re-check esp32/include/input/gesture_timing.h.
App copy still says "hold for 10 seconds" and "blinking lights"; the app is being updated to match.
Remove this comment once confirmed.
-->

Before you use the Duo, read [Safety & Clearances]({{ site.baseurl }}/safety-and-clearances/) for burn hazards and when to stop and call Focal.

## On this page

- [Set up in the app](#set-up-in-the-app)
- [The pull string](#the-pull-string)
- [Move your Duo](#move-your-duo)
- [Still stuck?](#still-stuck)

## Set up in the app

1. Download the Focal Home app and sign in.
2. Tap **Add heater**.
3. Follow the steps in the app. It shows you how to put the Duo in setup mode with the pull string, then connects it to your WiFi.

Check your network against [WiFi and app requirements]({{ site.baseurl }}/home-wifi-requirements/) first. When setup is complete, the lights flash green three times.

## The pull string

Your Duo has two heating spots, spot 1 with a purple light and spot 2 with an orange light. The string under the Duo works with no phone, WiFi or internet. A short pull adjusts both spots together: Off → 3 → 2 → 1 → Off. To control the two spots individually, use the app instead.

A long pull does something else: it lets you slide the Duo along the Rail, as described in [Move your Duo](#move-your-duo).

## Move your Duo

Give the string a long pull to release the Duo from the Rail. Slide the Duo along the Rail to where you want it, then let go of the string to lock it back in place.

<!-- Wording from restaurant Individual Heater Control ("Slide the heater on the Rail"). Not yet confirmed for Home: whether heat stays on while it's released, whether the app notices the move, and whether a hot-lamp or weight warning is needed. Link to Home Install Heaters once that guide exists. -->

## Still stuck?

Contact Focal Support at [support@focalheat.co](mailto:support@focalheat.co).
