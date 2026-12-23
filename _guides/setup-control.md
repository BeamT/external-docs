---
title: Setup & Control
audience: [customer]
audience_order: {customer: 10}
product: both
stage: [operate]
operate_order: {restaurant: 10, home: 10}
order: 11
summary: Set up the Focal app and control your heaters.
version: "1.1"
updated: "2026-10-21"
---

<!--
DRAFT FOR REVIEW. Deliberately short: the Focal Heat app's own instructions are the
reference and can change, so this guide only covers what the app can't (the pull string). Source: Notion "Setup Mode and reset gestures, LED patterns and Setup
Network name confirmed" (2026-12-01) plus Loren's pasted WiFi setup and reset text.
Hold times are starting values tuned on hardware; re-check esp32/include/input/gesture_timing.h.
App copy still says "hold for 10 seconds" and "blinking lights"; the app is being updated to match.
Remove this comment once confirmed.
-->

{% capture banner %}
<a class="fixit-banner fixit-banner--compact" href="https://apps.apple.com/us/app/focal-heat/id6843166550"><span class="fixit-banner-text"><span class="fixit-banner-eyebrow">On iPhone? Get the iOS app on the App Store</span><span class="fixit-banner-title">Android app coming soon</span></span><span class="fixit-banner-arrow" aria-hidden="true">&rarr;</span></a>
{% endcapture %}
{% include productonly.html for="home" content=banner %}

{% capture safety_restaurant %}
Before you use the heaters, read [Safety & Clearances]({{ site.baseurl }}/safety-and-clearances/) for burn hazards and when to stop and call Focal.
{% endcapture %}
{% include productonly.html for="restaurant" content=safety_restaurant %}

## On this page

{% capture toc_restaurant %}
- [Logging in](#logging-in)
- [Add it to your home screen](#add-it-to-your-home-screen)
- [Accessing the menu](#accessing-the-menu)
- [The two modes](#the-two-modes)
- [Set your schedule](#set-your-schedule)
- [How heat levels get set](#how-heat-levels-get-set)
- [The Heater Control page](#the-heater-control-page)
- [How Schedule Mode behaves](#how-schedule-mode-behaves)
{% endcapture %}
{% include productonly.html for="restaurant" content=toc_restaurant %}

{% capture toc_home %}
- [Set up in the app](#set-up-in-the-app)
- [The pull string](#the-pull-string)
- [Move your Duo](#move-your-duo)
- [Still stuck?](#still-stuck)
{% endcapture %}
{% include productonly.html for="home" content=toc_home %}

{% capture intro %}
This guide covers Focal Control, the app you use to run every heater in your space at once. To adjust a single heater, at the unit or for one guest, see [Individual Heater Control]({{ site.baseurl }}/individual-heater-control/).
{% endcapture %}
{% include productonly.html for="restaurant" content=intro %}

## Logging in

{% capture body %}
Focal emails you a unique login link and a password. Open the link, enter your password, and you're in. There's nothing to download to get started.
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## Add it to your home screen

{% capture body %}
Focal Control runs in your browser, but you can save it to your home screen so it opens like an app.

{% include step.html number="1" title="On iPhone or iPad" body="Open Focal Control in Safari, tap the Share icon, choose Add to Home Screen, then confirm." %}

{% include step.html number="2" title="On Android" body="Open Focal Control in Chrome, tap the three-dot menu, choose Install and Create Shortcut, then confirm." %}
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## Accessing the menu

{% capture body %}
Tap the menu icon in the upper left corner, next to the Focal logo. The menu has three sections: Heater Control, Scheduling, and Settings.
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## The two modes

{% capture body %}
Focal Control always runs in one of two modes, and knowing which one you're in explains almost everything the system does.

**Schedule Mode** manages the heat for you. Inside the hours you set, heaters turn on when guests sit down and turn off when they leave. At closing, everything shuts off automatically. This is the mode you'll run day to day.

**Manual Mode** hands full control to you and your guests, with no automatic shutdown. It's meant for stretches when you want the heaters on outside your normal hours. Because nothing turns off on its own in Manual Mode, don't leave the system in it overnight.
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## Set your schedule

{% capture body %}
{% include step.html number="1" title="Open Scheduling" body="From the menu, tap Scheduling and turn on Schedule Mode." %}

{% include step.html number="2" title="Pick your days and hours" body="Select the days you're open, then set a start and end time for each. Tap Save Settings when you're done." %}

### Skip an upcoming holiday

Open Scheduling, uncheck the days you're closed, and tap Save Settings. The heaters stay off on those days and pick your normal schedule back up afterward.
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## How heat levels get set

{% capture body %}
Heat runs from OFF (0) up to HIGH (3). In Schedule Mode, when a heater turns on for guests, Focal sets how hot it runs based on the outside temperature:

{% include checklist.html items="Below 55°F: Level 3 (HIGH) | 55 to 60°F: Level 2 | 60 to 65°F: Level 1 | 65°F and above: no heat" %}

Any manual change, whether from you or a guest, always takes priority over the automatic level.
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## The Heater Control page

{% capture body %}
This is your home base. At a glance it shows the current mode, your schedule status, the next shutdown time, and overall system health. It also has the All Heaters control for pushing a level to the whole space at once, and a zone map that shows where each heater sits, with a purple side and an orange side for the two guests each heater covers.

### Warm the space before service

Use the All Heaters control on this page to push a heat level to every heater at once. This works any time you're inside your scheduled hours, so it's the quickest way to take the chill off before guests arrive.

### Run the heaters outside your hours, just once

From this page, switch to Manual Mode, run the heaters as long as you need, then switch back to Schedule Mode when you're done. Your saved hours stay exactly as they were. Just remember that Manual Mode has no automatic shutoff, so don't leave it running overnight.
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## How Schedule Mode behaves

{% capture body %}
Outside your scheduled hours, the heaters stay disabled. If someone tries to turn one on at the unit during that time, it flashes yellow to show it can't run yet.

Inside your hours, heaters turn on when guests sit down and turn off when they leave, at the level set by the outside temperature (see [How heat levels get set](#how-heat-levels-get-set)). Any change you or a guest makes overrides the automatic level for that heater until the next cycle.
{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

## Set up in the app

{% capture body %}
1. On iPhone, download the Focal Heat app from the [iOS App Store](https://apps.apple.com/us/app/focal-heat/id6843166550) and sign in. The Android app is coming soon.
2. Tap **Add heater**.
3. Follow the steps in the app. It shows you how to put the Duo in setup mode with the pull string, then connects it to your WiFi.

Check your network against [WiFi Requirements]({{ site.baseurl }}/home-wifi-requirements/) first. When setup is complete, the lights flash green three times.
{% endcapture %}
{% include productonly.html for="home" content=body %}

## The pull string

{% capture body %}
Your Duo has two heating spots, spot 1 with a purple light and spot 2 with an orange light. The string under the Duo works with no phone, WiFi or internet. A short pull adjusts both spots together: Off → 3 → 2 → 1 → Off. To control the two spots individually, use the app instead.

A long pull does something else: it lets you slide the Duo along the Rail, as described in [Move your Duo](#move-your-duo).
{% endcapture %}
{% include productonly.html for="home" content=body %}

## Move your Duo

{% capture body %}
Give the string a long pull to release the Duo from the Rail. Slide the Duo along the Rail to where you want it, then let go of the string to lock it back in place.

<!-- Wording from restaurant Individual Heater Control ("Slide the heater on the Rail"). Not yet confirmed for Home: whether heat stays on while it's released, whether the app notices the move, and whether a hot-lamp or weight warning is needed. Link to Home Install Heaters once that guide exists. -->
{% endcapture %}
{% include productonly.html for="home" content=body %}

## Still stuck?

{% capture body %}
Contact Focal Support at [support@focalheat.co](mailto:support@focalheat.co).
{% endcapture %}
{% include productonly.html for="home" content=body %}
