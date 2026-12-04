---
title: Troubleshooting
audience: [customer, installer]
audience_order: {customer: 20, installer: 65}
product: both
stage: [service]
install_order: {restaurant: 65}
order: 80
summary: Get help with issues.
version: "1.7"
updated: "2026-12-01"
---

## On this page

{% capture toc_restaurant %}
- [Troubleshoot Now](#troubleshoot-now)
- [Issues](#issues)
- [Still stuck?](#still-stuck)
{% endcapture %}
{% include productonly.html for="restaurant" content=toc_restaurant %}

{% capture toc_home %}
- [Issues](#issues)
- [Still stuck?](#still-stuck)
{% endcapture %}
{% include productonly.html for="home" content=toc_home %}

{% capture now_restaurant %}
## Troubleshoot Now

Follow the prompts to fix the issue, or we'll send an email to Focal Support with the details.

{% include fixitbanner.html %}
{% endcapture %}
{% include productonly.html for="restaurant" content=now_restaurant %}

## Issues

{% capture offline_restaurant_body %}
### Can't control the heater

Covers offline, app, or QR code control. First give the pull string a short pull. Flashing yellow lights mean Schedule Mode is active outside its scheduled hours, not a fault — see [Setup & Control]({{ site.baseurl }}/setup-control/). Otherwise it's a connectivity problem: check the affected heater has power, and if all heaters are offline, check your Focal Hub (or networking box on older systems) is plugged in and has internet — see [WiFi Requirements]({{ site.baseurl }}/wifi-requirements/).

{% include video.html id="cant-control-video" src="cant-control-heater.mp4" poster="cant-control-heater-poster.jpg" qr="cant-control-heater-qr.svg" caption="Heater showing offline" %}
{% endcapture %}
{% include productonly.html for="restaurant" content=offline_restaurant_body %}

{% capture offline_home %}
### Heater is offline

Check the heater's lights are on. If they're dark, see [No power or lights](#no-power-or-lights). If they're on:

1. **Power cycle it.** Give the string a long pull until the lights go off, then let go. Wait 30 seconds.
2. **Change its WiFi.** In the app, tap the heater's settings icon, tap **Change Wifi**, and follow the instructions in the app.

If it's still offline, check your network against [WiFi Requirements]({{ site.baseurl }}/home-wifi-requirements/).
{% endcapture %}
{% include productonly.html for="home" content=offline_home %}

### No power or lights

Re-seat the heater first (give the string a long pull, slide the heater off the Rail, then slide it back on until it locks). If other heaters on the same Rail are also dark, check the Rail switch (on the cord-exit end, underneath the Rail) and the breaker, then test the outlet on a known-good circuit.

{% capture power_restaurant %}
If Focal sends a replacement heater, see [Replace Heaters]({{ site.baseurl }}/replace-heaters/).
{% endcapture %}
{% include productonly.html for="restaurant" content=power_restaurant %}

{% capture power_home %}
If it still won't light, contact Focal Support at [support@focalheat.co](mailto:support@focalheat.co).
{% endcapture %}
{% include productonly.html for="home" content=power_home %}

{% capture power_video %}
{% include video.html id="no-power-video" src="no-power-lights.mp4" poster="no-power-lights-poster.jpg" qr="no-power-lights-qr.svg" caption="Checking power at the Rail" %}
{% endcapture %}
{% include productonly.html for="restaurant" content=power_video %}

{% capture notheating_restaurant %}
### Heater isn't heating

Confirm it has power and isn't in Schedule Mode (see above), then try a short pull to change the heat level.

{% include video.html id="not-heating-video" src="heater-not-heating.mp4" poster="heater-not-heating-poster.jpg" qr="heater-not-heating-qr.svg" caption="Heater online but not emitting heat" %}
{% endcapture %}
{% include productonly.html for="restaurant" content=notheating_restaurant %}

### Heater is hard to move

Give the string a long pull before sliding the heater along the Rail; a short pull won't release it.

### Heater is physically damaged

Move it off the slot and secure any loose parts so nothing falls.

{% include warn.html text="Don't operate a damaged heater." %}

## Still stuck?

{% capture stuck_restaurant %}
Run through the [troubleshooting tool]({{ site.baseurl }}/fixit/) to send Focal Support a full report, or email [support@focalheat.co](mailto:support@focalheat.co) directly with a photo of the heater's QR code or serial number and what you've already tried.
{% endcapture %}
{% include productonly.html for="restaurant" content=stuck_restaurant %}

{% capture stuck_home %}
Email Focal Support at [support@focalheat.co](mailto:support@focalheat.co) and tell us what you've already tried.
{% endcapture %}
{% include productonly.html for="home" content=stuck_home %}

{% comment %}{% include serial.html %}{% endcomment %}
