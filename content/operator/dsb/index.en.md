---
title: DSB
shortName: DSB
country:
  - denmark
content_images:
  - image.webp
aliases:
  - /booking/dsb-international-website
  - /booking/dsb-ticket-office
  - /booking/dsb-website
updates:
  - message: "Added access to DSB 1' Lounges in Copenhagen, Aarhus and Odense with 1st-class FIP Coupons and FIP 50 Tickets."
    date: 2026-12-01
  - message: "Removed the unverified claim that FIP Tickets are valid on Scandlines ferries."
    date: 2026-09-20
  - message: "Added age limits and rules for children."
    date: 2026-09-19
  - message: "DSB Vores Tog routes in Jutland and on Funen, formerly operated by GoCollective, are FIP-valid from 1 September."
    date: 2026-09-03
  - message: "Added DSB on-board surcharge and breakfast time."
    date: 2026-08-09
  - message: "Added HOTNAT and AJC."
    date: 2026-07-13
  - message: "Added a direct RJ service between Copenhagen and Prague."
    date: 2026-07-07
  - message: "Added DB FIP Hotline."
    date: 2026-06-13
  - message: "Changed in DSB message regarding Regional services."
    date: 2026-05-13
  - message: "Clarified FIP validity on buses and rail replacement services."
    date: 2026-05-04
  - message: "Reclassified Hamburg–Copenhagen trains from EC to ECE and clarified reservation rules."
    date: 2025-12-28
  - message: "Added FIP information for DSB."
    date: 2025-05-07
---

The DSB (Danske Statsbaner) is the state-owned railway company in [Denmark](/country/denmark "Denmark"). It operates the majority of passenger traffic on the Danish rail network. Under the operator name "DSB Vores Tog," it has also been operating train services in Central and West Jutland and on Funen since September 1, 2026. [^4]

## Summary

- FIP 50 and FIP Coupons are accepted.
- Reservations are generally not mandatory.

## Validity of FIP Tickets

{{< fip-validity type="fip-coupon" status="valid" >}}

{{< fip-validity type="fip-reduced-ticket" status="valid" subtitle="FIP 50" >}}

FIP Coupons and FIP 50 Tickets are valid on DSB connections. For cross-border journeys, either a continuous FIP 50 Ticket or FIP Coupons for both countries must be available.

## Train Categories and Reservations

Within Denmark, reservations are possible but not mandatory. For cross-border journeys to and from Germany, the `ECE` and `RAIL JET` trains Hamburg – Copenhagen are usually reservation-required during the summer. If a reservation is bought on the train, an on-board surcharge of 50 DKK per reservation will be levied.

{{% train-category
    id="intercity-lyn"
    title="IntercityLyn (ICL)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

IntercityLyn trains are the fastest trains of DSB. They operate at speeds of up to 180 km/h with few stops on the main routes across the country, connecting cities like Aalborg, Aarhus, and Copenhagen.

{{% /train-category %}}

{{% train-category
    id="intercity"
    title="Intercity (IC)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Intercity trains are similar to `ICL` trains but stop more frequently and are slower. They also operate cross-border to Flensburg, Germany.

{{% /train-category %}}

{{% train-category
    id="ece"
    title="Eurocity-Express (ECE)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Eurocity-Express trains operate cross-border on the route between Hamburg and Copenhagen, currently via Padborg, Kolding, and Odense.

#### Reservations

A reservation is recommended for cross-border journeys and usually mandatory during the peak season (summer).

{{% /train-category %}}

{{% train-category
    id="rj"
    title="Railjet (RAIL JET)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Railjet trains operate cross-border on the route between Copenhagen and Prague via Hamburg and Berlin.

In the DSB journey planner, these trains are shown as `RAIL JET`; in other journey planners such as DB, they are shown as `RJ`.

#### Reservations

A reservation is recommended for cross-border journeys and usually mandatory in the peak season (summer).

{{% /train-category %}}

{{% train-category
    id="regional"
    title="Regional Train (R / RE)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Regional trains provide local connections between various locations. Outside the S-train network in Copenhagen, they stop at all stations and are therefore slower.

As of September 1, 2026, the DSB Vores Tog (formerly GoCollective) routes in Central and West Jutland and on Funen can also be used. [^4]

{{< confusion denmark >}}
Trains from other operators are also displayed as `R`, so always check beforehand if the operator is DSB. \
Trains marked as `RA` are not operated by DSB and therefore not included in FIP. \
Trains marked as `RE` are usually DSB operated trains.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="s-tog"
    title="S-tog (S)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

The Copenhagen S-train is also operated by DSB and can therefore be used with FIP Tickets. It operates at frequent intervals, stopping at all stations, and is comparable to S-train systems in other countries.

{{% /train-category %}}

{{% train-category
    id="bus"
    title="Bus"
    type="bus"
    fip_accepted=false
    reservation="not-possible"
%}}

FIP discounts do not apply on buses. On rail replacement buses, FIP discounts apply when they replace a train on which FIP would have been valid.

{{% /train-category %}}

## Ticket and Reservation Purchase

### Online

{{% booking id="dsb-website"
    subtitle="Only for domestic connections"
/%}}

{{% booking id="dsb-international-website"
    subtitle="For national and cross-border connections"
/%}}

{{% booking id="db-website"
    subtitle="For national and cross-border connections"
/%}}

{{% booking id="oebb-website"
    subtitle="For national and cross-border connections"
/%}}

{{% booking id="db-website-fip-db"
    subtitle="Cross-border FIP 50 Tickets between Germany and Denmark, with ticket portion only for the Danish section. For Deutsche Bahn employees only."
/%}}

{{% booking id="db-website-fip-international"
    subtitle="Cross-border FIP 50 Tickets between Germany and Denmark for the entire route (not valid in the issuing country of the FIP Card)"
/%}}

### Telephone

{{% booking id="db-phone-fip-db"
    subtitle="Cross-border FIP 50 Tickets between Germany and Denmark, with ticket portion only for the Danish section. For Deutsche Bahn employees only."
/%}}

### On-Site

{{% booking id="dsb-ticket-office" /%}}

{{% booking id="db-ticket-office"
    subtitle="Cross-border FIP 50 Tickets between Germany and Denmark"
/%}}

{{% booking id="sbb-ticket-office"
    reservations=nil
/%}}

## Discounts

{{< children-discount >}}

| Age                                  | Discount                                                                   |
| ------------------------------------ | -------------------------------------------------------------------------- |
| {{< icon "child_care" >}} 0–11 years | Free for two children when accompanied by an adult with a valid ticket[^3] |
| {{< icon "child_hat" >}} 12–15 years | 50% discount[^3]                                                           |
| {{< icon "person" >}} from 16 years  | Regular price[^3]                                                          |

## Special Tariff Conditions

### Break of Journey

With FIP 50 Tickets, the journey can be interrupted, but it must be confirmed by train staff.[^1]

### Rail Replacement Services

On rail replacement buses, FIP discounts apply when they replace a train on which FIP would have been valid.

### Copenhagen Airport

FIP facilities are not valid on Øresundståg services from Københavns Hovedbanegård (Copenhagen Central Station) to Københavns Lufthavn Station (Copenhagen Airport railway station).

### FIP 50 in Copenhagen and Aarhus

FIP 50 Tickets cannot be issued for trips between stations within the Copenhagen metropolitan area or the Aarhus-Grenaa region. Only trips beyond these regions are possible. FIP Coupons, however, are valid for trips within these regions.

### Connections - AJC

This operator is part of AJC (Agreement on Journey Continuation). [More information in the FAQ.](/general/faq/#ajc)

## Lounge access

DSB 1' Lounges are available at Copenhagen Central, Aarhus Central, and Odense stations. 1st-class FIP Coupons and 1st-class FIP 50 Tickets grant access. See the [DSB 1' Lounge information](https://www.dsb.dk/en/all-about-the-journey/at-the-station/dsb1-lounge) for details.[^2]

## Recommendations

{{% highlight tip %}}
DSB offers reliable and comfortable service. The 1st class is particularly worthwhile for FIP journeys in Denmark, as it provides complimentary tea, coffee, water, and snacks at all times, a small breakfast is served in the morning between 5.00 am and 9.30 am. Additionally, a free drink (coffee, tea, water) can be obtained at 7/11 at the station. [^2]
{{% /highlight %}}

## Sources

[^1]: [Rail Delivery Group](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782261-denmark.html)

[^2]: [DSB 1'](https://www.dsb.dk/en/all-tickets/dsb1-addon)

[^3]: [DSB – Explore Denmark by Train](https://www.dsb.dk/en/explore-denmark-by-train/)

[^4]: [DSB Vores Tog](https://www.dsb.dk/om-dsb/presse/nyheder/gocollectives-tog-bliver-til-vores-tog--og-far-ny-direktor)
