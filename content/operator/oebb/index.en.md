---
title: ÖBB
shortName: ÖBB
country:
  - austria
  - liechtenstein
content_images:
  - image.webp
aliases:
  - obb
  - /booking/oebb-phone
  - /booking/oebb-ticket-machine
  - /booking/oebb-ticket-office
  - /booking/oebb-website
updates:
  - message: "Clarified that FIP Coupons and FIP 50 Tickets do not grant access to ÖBB Lounges; Nightjet passengers with a sleeper reservation can use NS International lounges in Amsterdam and Rotterdam."
    date: 2026-12-01
  - message: "Clarified that the class categories apply to Railjets and removed the duplicate section from the EN/FR pages."
    date: 2026-10-04
  - message: "Clarified that the class categories apply to Railjets and removed the duplicate section from the EN/FR pages."
    date: 2026-10-04
  - message: "Added the Brenner surcharge to the ÖBB website."
    date: 2026-10-02
  - message: "Added age limits and rules for children."
    date: 2026-09-19
  - message: "Renamed Vienna Airport Lines VAL busses."
    date: 2026-09-05
  - message: "Added HOTNAT and AJC."
    date: 2026-07-13
  - message: "Added booking information for cross-border SŽ trains."
    date: 2026-07-11
  - message: "Added DB FIP Hotline."
    date: 2026-06-13
  - message: "Removed Schneebergbahn."
    date: 2026-05-15
  - message: "Added temporary booking information for ÖBB Hotline in Germany."
    date: 2026-05-12
  - message: "Clarified FIP validity on buses and rail replacement services."
    date: 2026-05-04
  - message: "Removed ÖBB IC Bus (ICB) section."
    date: 2026-02-13
  - message: "Updated FIP validity for EC and RJ trains between Italy and Austria."
    date: 2026-01-10
  - message: "Added corridor traffic Salzburg – Kufstein."
    date: 2026-01-07
---

ÖBB (Austrian Federal Railways) is [Austria](/country/austria "Austria")’s national railway company and the country’s most important rail operator. It operates the majority of passenger services in Austria.

## Summary

- ÖBB accepts FIP Coupons and FIP 50 Tickets.
- Pay attention to trains of other operators without FIP acceptance.
- No FIP on Vienna Airport Express `CAT`.
- Special rules for trains to Italy, Nightjets, and Motorail trains.
- ÖBB FIP Coupon is also valid in Liechtenstein.

## Validity of FIP Tickets

{{< fip-validity type="fip-coupon" status="valid" >}}

{{< fip-validity type="fip-reduced-ticket" status="valid" subtitle="FIP 50" >}}

FIP Coupons and FIP 50 Tickets are valid on ÖBB services. For cross-border journeys, either a through FIP 50 Ticket or FIP Coupons for both countries are required.

{{% highlight important %}}
When traveling with a FIP Coupon, the use of ÖBB long-distance trains in Austria (`RJX`, `RJ`, `EC`, `ICE`, `IC`, `IR`, `D`) requires a supplement. The supplement can be purchased on board during ticket inspection, or alternatively at ÖBB ticket counters and machines. The supplement is valid for a maximum of 2 days, matching the date on the FIP Coupon. Seat reservations are not included in the supplement and must be purchased separately. With FIP 50 Tickets, no additional supplement is required.

Cost: \
1st class:€ 15 \
2nd class:€ 10
{{% /highlight %}}

## Train Categories and Reservations

### Long-Distance

{{% train-category
    id="rj"
    title="Railjet (RJ) / Railjet Xpress (RJX)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

National and international high-speed trains of ÖBB’s highest category. They run regularly between Austria’s major cities and to Germany, Italy, Czech Republic, Hungary, Slovakia, and Switzerland. Trains have 3 classes and a bistro. Railjets with fewer stops are marketed as Railjet Xpress.

There are three classes in the Railjet:

- **Economy**: Comparable to 2nd class. Within Germany, 2nd class tickets are valid in this class.
- **First Class**: Comparable to 1st class. A FIP Card for 1st class is required. Within Germany, 1st class tickets are valid in this class.
- **Business**: 1st class with welcome drink (only from Austria / Czech Republic) and separate compartments. Not usable with FIP Coupon outside Germany, even with the corresponding surcharge. Within Germany, these areas can be used with a 1st class ticket.

[Detailed overview of the classes on the ÖBB website](https://www.oebb.at/en/reiseplanung-services/im-zug/abteile-komfortklassen)

For Railjets to Italy, a supplement is payable from the Italian border. See [Special Tariff Conditions](#traffic-to-italy).

{{< confusion austria >}}
`RJ` is also the abbreviation for RegioJet, where no FIP Tickets are valid.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="ic"
    title="Intercity (IC) / Intercity-Express (ICE)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Most `IC` trains on main routes have gradually been replaced by Railjets. `IC` trains still operate on secondary routes such as Graz – Linz, Graz – Salzburg, Graz – Innsbruck, Klagenfurt – Salzburg, Vienna – Gmunden – Stainach-Irdning, and as supplements to Railjets on Vienna–Lienz (East Tyrol). There are also `IC` and `ICE` trains on some international routes to Germany in cooperation with Deutsche Bahn, with the Austrian section operated by ÖBB.

{{< confusion austria >}}
Some Regiojet trains within Austria are labeled as `IC`; FIP Tickets are not valid on these trains.
{{< /confusion >}}

#### Reservations

Reservation is mandatory sometimes in high season (summer) on international routes to Germany, only for cross-border journeys.

{{% /train-category %}}

{{% train-category
    id="ir"
    title="InterRegio (IR)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

From August 2025, InterRegio `IR` will be introduced as a new long-distance category on secondary routes, largely replacing previous `IC` services. Examples include Graz – Unzmarkt or Graz – Linz. The aim is to connect places to long-distance services that previously had few or no direct connections. Trains run every two or four hours.

{{% /train-category %}}

{{% train-category
    id="ec"
    title="Eurocity (EC)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

International trains to neighboring countries operated by ÖBB in cooperation with other railways. Some of these services are also labeled as `IC`.

For Eurocity trains to Italy, a supplement is payable from the Italian border. See [Special Tariff Conditions](#traffic-to-italy).

{{% /train-category %}}

{{% train-category
    id="nj"
    title="Nightjet (NJ) / EuroNight (EN)"
    type="sleeper"
    fip_accepted=true
    reservation="required"
%}}

ÖBB night trains to various European countries. They offer sleeper, couchette, and seating cars and are operated abroad in cooperation with other railways.

{{< highlight important >}}
National free travel for Deutsche Bahn staff is not recognized in Germany. If any part of the Nightjet journey is in Germany (start, end, or transit), DB staff must buy a ticket at the FIP Global Fare for the entire route. For journeys outside Germany with a FIP Coupon, a reservation/surcharge for sleeper/couchette cars is required.
{{< /highlight >}}

**FIP Global Fare:** yes \
_Tip:_ For trips from Germany to Italy, use national free travel to Salzburg and board the Nightjet there to avoid the FIP Global Fare.

#### Reservations

For Nightjet trains, reservations/surcharges for sleeper and couchette cars can be booked. A FIP Coupon for the countries/railways traveled through is required. If no FIP Coupon is used, a ticket at the FIP Global Fare for the entire route can be purchased.

**Cost:** depends on route, occupancy, and car category.

{{% /train-category %}}

{{% train-category
    id="d"
    title="D-Zug (D)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

`D` trains are mainly used as relief trains during peak times (e.g., Fridays and Sundays), usually only offer 2nd class, and provide no special comfort as they use older rolling stock.

{{% /train-category %}}

### Local Services

{{% train-category
    id="rex"
    title="Regionalexpress (REX) / Cityjet Xpress (CJX)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Fast local train with fewer stops and modern rolling stock.

{{< confusion austria >}}
Regionalexpress trains are sometimes operated by other private railways where ÖBB FIP Tickets are not accepted. If in doubt, check the operator via the provider’s website or [bahn.de](https://int.bahn.de/en).
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="r"
    title="Regionalzug (R)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Local train stopping at most stations.

{{< confusion austria >}}
Regional trains are sometimes operated by other private railways where ÖBB FIP Tickets are not accepted. If in doubt, check the operator via the provider’s website or [bahn.de](https://int.bahn.de/en).

The designation `R` Regionalzug is also used in ÖBB’s journey planner for purely tourist services where FIP Tickets are not valid. These are marked with footnotes indicating “special fare.”
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="s"
    title="Schnellbahn (S)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Local train at least hourly, stopping at all stations. Comparable to an S-Bahn.

{{< confusion austria >}}
S-Bahn services are sometimes operated by other private railways where ÖBB FIP Tickets are not accepted. If in doubt, check the operator via the provider’s website or [bahn.de](https://int.bahn.de/en).

Including:

- S-Bahn Upper Austria: S5 Linz – Eferding (Linzer Lokalbahn)
- S-Bahn Salzburg: S1 Salzburg – Lamprechtshausen, S11 Salzburg – Ostermiething (Salzburger Lokalbahn)
- S-Bahn Styria: S11 Graz – Übelbach (Steiermarkbahn)
- S6, S61 Graz – Wies-Eibiswald, S7 Graz – Köflach (Graz-Köflacher Eisenbahn)
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="oebb-postbus"
    title="ÖBB Postbus"
    type="bus"
    fip_accepted=false
    reservation="not-possible"
%}}

FIP Tickets are not valid on ÖBB Postbus. On rail replacement buses, FIP discounts apply when they replace a train on which FIP would have been valid.

{{% /train-category %}}

## Ticket and Reservation Purchase

### Online

{{% booking id="oebb-website" %}}
##### Brenner Supplement

{{% float-image
    src="oebb_brennerzuschlag.webp"
    alt="Brenner supplement offer details"
    width="25%"
    position="right"
%}}
When booking, you must select the "Interrail Globalpass" option under "Add discount" when choosing the passengers. During the subsequent connection selection, choose the ticket option "Aufpreis Brennerverkehr Passzuschlag 1".

According to the offer details, this offer is intended for passengers who hold a pass (Interrail, Eurail, network passes, etc.) valid for the entire journey. This also includes FIP Coupons.
{{% /float-image %}}
{{% /booking %}}

{{% booking id="db-website" %}}
Reservations for direct trains are cheaper via ÖBB.
{{% /booking %}}

{{% booking id="db-website-fip-db"
    subtitle="Cross-border FIP 50 Tickets between Germany and Austria, with ticket portion only for the Austrian section. For employees of Deutsche Bahn only."
%}}
Reservations for direct trains are cheaper via ÖBB.
{{% /booking %}}

{{% booking id="db-website-fip-international"
    subtitle="Cross-border FIP 50 Tickets between Germany and Austria for the entire route (not valid in the issuing country of the FIP Card)"
%}}
Reservations for direct trains are cheaper via ÖBB.
{{% /booking %}}

### Telephone

{{% booking id="oebb-phone"
    subtitle="Incl. Nightjet Booking"
/%}}

{{% booking id="db-phone-fip-db"
    subtitle="Cross-border FIP 50 Tickets between Germany and Austria, with ticket portion only for the Austrian section. For employees of Deutsche Bahn only."
%}}
Reservations for direct trains are cheaper via ÖBB.
{{% /booking %}}

### On-Site

{{% booking id="oebb-ticket-office"
    subtitle="Incl. Nightjet Booking"
/%}}

{{% booking id="oebb-ticket-machine" /%}}

{{% booking id="db-ticket-office"
    subtitle="Cross-border FIP 50 Tickets between Germany and Austria. Incl. Nightjet Booking"
%}}
Reservations for direct trains are cheaper via ÖBB.
{{% /booking %}}

{{% booking id="sbb-ticket-office"
    subtitle="Booking of FIP 50 Tickets only possible for SBB and ÖBB employees"
    classes.first="CHF 4"
    classes.second="CHF 4"
/%}}

{{% booking id="sz-ticket-office"
    subtitle="For cross-border trains between Slovenia and Austria"
/%}}

### On the Train

Tickets can be purchased on board if you immediately contact the conductor. However, they are usually more expensive than tickets bought in advance. On S-Bahn routes, tickets must be purchased before boarding.

## Discounts

{{< children-discount >}}

| Age                                  | Discount           |
| ------------------------------------ | ------------------ |
| {{< icon "stroller" >}} 0–5 years    | Free of charge[^2] |
| {{< icon "child_care" >}} 6–14 years | 50% discount[^2]   |
| {{< icon "person" >}} from 15 years  | Regular price[^2]  |

From the age of 6, when traveling with a FIP Coupon on long-distance trains, the [supplement](#validity-of-fip-tickets) must also be paid for each child.

{{% highlight tip %}}
With children, the ÖBB Vorteilscard Family for € 21 is quickly worthwhile. \
[See ÖBB](https://www.oebb.at/en/tickets-kundenkarten/kundenkarten/vorteilscard)
{{% /highlight %}}

## Special Tariff Conditions

### Trains to Italy

On international long-distance services from Austria to Italy, ÖBB FIP Coupons are also accepted in the Italian section in addition to FS FIP Coupons (not on regional services), but a supplement must be paid for both. This can be purchased [online](#oebb-website), on board or at ÖBB ticket counters.

#### Brenner – Bolzano – Verona – Venice/Ancona/Bologna

ÖBB or FS FIP Coupons are valid in the Italian section on `EC` and `RJ` trains. For journeys to/from Italy or entirely within Italy, a supplement of € 10 (2nd class) or € 15 (1st class) must be paid. The [ÖBB supplement](/operator/oebb#validity-of-fip-tickets) is not charged on Brenner services.

#### Railjet Tarvisio Boscoverde – Venice

ÖBB or FS FIP Coupons are valid in the Italian section on `RJ` trains. For trips to/from Italy or entirely within Italy, a supplement of € 10 (2nd class) or € 15 (1st class) must be paid. The [ÖBB supplement](/operator/oebb#validity-of-fip-tickets) is not charged on Brenner services.

### REX63 (Pamhagen – Neusiedl am See)

On the REX63 line between Pamhagen and Neusiedl am See, both ÖBB and GySEV FIP Tickets are accepted.

### Liechtenstein

The railway in Liechtenstein is operated by ÖBB. FIP Tickets are valid here under Austrian conditions and without surcharge (Feldkirchen–Buchs SG).

### Vienna Airport: City Airport Train (CAT)

FIP Tickets are not valid on the `CAT` City Airport Train between Vienna Airport and Vienna Mitte.

FIP Coupons are accepted on ÖBB-operated local trains of S-Bahn line S7.

Ticket counters for ÖBB and `CAT` are located in Terminal 3.

{{% highlight tip %}}
If you travel with regular Vienna public transport tickets (e.g., Single journeys, 24-hour tickets or 7-day tickets via the WienMobil app) on the S-Bahn, these are only valid up to the city boundary at Schwechat. For the section between Schwechat and Vienna Airport, an additional ticket must be purchased at the counter or machine. WienMobil app tickets at the standard fare are only valid on the `CAT` or Vienna Airport Bus (VAB) with the CAT or VAB add-on ticket in the app.
{{% /highlight %}}

### Motorail

FIP Tickets are valid on ÖBB motorail trains. Vehicle transport costs are extra and excluded from the FIP discount.

### Autoschleuse Tauerntunnel (ASTB)

With a FIP Coupon, the Tauerntunnel car shuttle (Böckstein–Mallnitz-Obervellach) can be used. The vehicle must be registered to one of the FIP Coupon holders to be transported free of charge. Regular fares apply for accompanying passengers without a FIP Coupon.

FIP 50 discounts are not available.

### Corridor Traffic Salzburg – Kufstein

ÖBB long-distance trains operate between Salzburg and Kufstein on the German rail network without stopping. ÖBB FIP Coupons are valid on this section.

### Distinction Between Local and Long-Distance

Apart from the supplement for the FIP Coupon, there is no distinction between local and long-distance services. All tickets, including FIP 50 Tickets, are valid on all ÖBB trains.

### Break of Journey

Interrupting a journey is only possible for distances of 101 km or more and does not require additional formalities.

### Connections

#### HOTNAT

If a connecting train is missed at the stations Paris, Brussels, Cologne, Munich, Basel, or Zurich, HOTNAT can be used.

This operator is part of HOTNAT (Hop on the Next Available Train). [More information in the FAQ.](/general/faq/#hotnat)

#### AJC

This operator is part of AJC (Agreement on Journey Continuation). [More information in the FAQ.](/general/faq/#ajc)

### Rail Replacement Services

On rail replacement buses, FIP discounts apply when they replace a train on which FIP would have been valid.

## Lounge access

ÖBB operates lounges at several stations in Austria. FIP Coupons and FIP 50 Tickets are not accepted for access to ÖBB Lounges.

With a FIP Coupon or FIP 50 Ticket combined with a Sleeper-class reservation, Nightjet passengers can access the [NS International – Regus Express Lounges in Amsterdam and Rotterdam](https://www.nsinternational.com/en/stations/nsinternational-lounge) on the day of travel.

## Sources

[^1]: [Rail Delivery Group](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782238-austria-and-lichtenstein.html)

[^2]: [ÖBB – Travelling with children](https://www.oebb.at/en/reiseplanung-services/vor-ihrer-reise/mit-kindern-unterwegs)
