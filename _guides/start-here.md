---
title: "Installer: Start Here"
audience: [installer]
audience_order: {installer: 5}
product: both
stage: [install]
install_order: {restaurant: 5, home: 5}
order: 5
summary: Pre-job checklist and the full install sequence at a glance.
lead: true
version: "1.10"
updated: "2026-12-21"
---

## On this page
- [Confirm before you start](#confirm-before-you-start)
- [The install sequence](#the-install-sequence)

{% capture print_packet %}
Prefer a hard copy? The printable packet contains everything you need in one place.

{% include printlink.html url="/print/installer/" label="Open the printable installer packet" %}
{% endcapture %}
{% include productonly.html for="restaurant" content=print_packet %}

## Confirm before you start

{% capture restaurant_checks %}
{% include checklist.html items="Site plan and this packet are on hand, and the number of Rails and heaters on hand match the site plan | Focal Hub and its power cord are on hand, plus the restaurant's WiFi name and password (from Focal or the restaurant) in case the Hub isn't configured yet | A phone with a camera and internet, plus the Focal Control app link and password from Focal | A 2 mm hex wrench for the Rail end cap and bumper | The site is ready: the Rail mounting surface can support 300 lb, and a GFCI outlet on its own circuit is installed at the cord-exit end of each Rail" %}
{% endcapture %}
{% include productonly.html for="restaurant" content=restaurant_checks %}

{% capture home_checks %}
{% include checklist.html items="The site is ready: the Rail mounting surface can support 300 lb, and a GFCI outlet on its own circuit is installed at the cord-exit end of each Rail" %}
{% endcapture %}
{% include productonly.html for="home" content=home_checks %}

{% include warn.html text="Do not power on any Rail until mounting is complete and clearances are verified." %}

## The install sequence

Here's the whole job in order. Each guide ends with a link to the next one. Start with Safety & Clearances below and work straight through.

{% capture restaurant_steps %}
{% include stepitem.html number="1" title="Safety & Clearances" body="Required clearances and safety guidelines for every install." %}

{% include stepitem.html number="2" title="Install Hub" body="Mount the Focal Hub, plug it in, and connect it to WiFi if needed." %}

{% include stepitem.html number="3" title="Install Rails" body="Mount the Rails and power them on." %}

{% include stepitem.html number="4" title="Install Heaters" body="Install heaters onto the Rail." %}

{% include stepitem.html number="5" title="Assign Heaters" body="Scan and assign each heater to its slot." %}

{% include stepitem.html number="6" title="Troubleshooting" body="Get help with issues." %}
{% endcapture %}
{% include productonly.html for="restaurant" content=restaurant_steps %}

{% capture body %}{% include helpline.html %}{% endcapture %}
{% include productonly.html for="restaurant" content=body %}

{% capture home_steps %}
{% include stepitem.html number="1" title="Safety & Clearances" body="Required clearances and safety guidelines for every install." %}

{% include stepitem.html number="2" title="Install Rails" body="Mount the Rails and power them on." %}

{% include stepitem.html number="3" title="Install Duos" body="Install Duos onto the Rail." %}
{% endcapture %}
{% include productonly.html for="home" content=home_steps %}

{% capture body %}{% include helpline.html style="home" %}{% endcapture %}
{% include productonly.html for="home" content=body %}
