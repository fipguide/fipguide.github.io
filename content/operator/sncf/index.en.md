---
title: SNCF Voyageurs
shortName: SNCF
country:
  - france
  - germany
  - monaco
  - italy
  - spain
  - belgium
  - luxembourg
content_images:
  - image.webp
aliases:
  - /booking/sncf-phone
  - /booking/sncf-ticket-office
  - /booking/transilien-ticket-office
updates:
  - message: "Clarified RER and Transilien FIP rules: discounted tickets and Contremarques de Passage are available only at Transilien ticket offices; added guidance on the planned paper-ticket abolition."
    date: 2026-12-12
  - message: "Added SNCF Nomad ticket machines."
    date: 2026-11-21
  - message: "Added the Léman Express train category and FIP rules."
    date: 2026-10-24
  - message: "Added SNCF Connect booking information."
    date: 2026-10-22
  - message: "Updated ICN reservation prices."
    date: 2026-10-04
  - message: "Added boarding rules in France."
    date: 2026-10-04
  - message: "Added age limits and rules for children."
    date: 2026-09-19
  - message: "Added HOTNAT and AJC."
    date: 2026-07-13
  - message: "Added SNCF trains in Germany."
    date: 2026-05-12
  - message: "Clarified FIP validity on buses and rail replacement services."
    date: 2026-05-04
  - message: "Added FIP 75 information in several places."
    date: 2026-04-01
  - message: "Removed further references of Paris tram."
    date: 2026-03-21
  - message: "Clarified FIP validity for direct Frankfurt–Bordeaux ICE."
    date: 2026-03-15
  - message: "Added a direct Frankfurt–Bordeaux train."
    date: 2026-02-01
  - message: "Removed FIP acceptance for Paris trams."
    date: 2026-01-31
  - message: "Added guidance on ticket barriers and temporary access passes at RER, Transilien, and tram stations."
    date: 2026-01-28
  - message: "Updated SNCF booking ways."
    date: 2026-01-18
  - message: "Updated FIP validity on Paris trams."
    date: 2026-01-14
  - message: "Added lookup for intercité reservations."
    date: 2026-01-07
  - message: "Updated SNCF reservation prices."
    date: 2026-01-03
  - message: "Minor adjustments SNCF."
    date: 2025-12-27
  - message: 'Describe two operators on "Marseille – Toulon" route.'
    date: 2025-12-07
  - message: "Minor SNCF improvements."
    date: 2025-12-06
  - message: "Removed FIP 50 ticket booking from SNCB website."
    date: 2025-11-08
  - message: "SNCF added."
    date: 2025-10-12
---

SNCF (Société Nationale des Chemins de fer Français) is the French national railway company and the main rail operator in [France](/country/france "France"). It operates almost all long-distance and regional trains in France.

## Summary

- Reservations are always required for long-distance trains (`TGV` inOui and Intercités).
- FIP discounts are not valid on OUIGO trains.
- Some suburban trains in Paris can be used under special conditions.
- Global fares apply for international long-distance trains.
- FIP discounts also apply on SNCF buses (except long-distance buses).

## Validity of FIP Tickets

{{< fip-validity type="fip-coupon" status="valid" >}}

{{< fip-validity type="fip-reduced-ticket" status="valid" subtitle="FIP 50 / FIP 75" >}}

{{< fip-validity type="fip-global-fare" status="valid" text="For international `TGV` trains" disable_dialog=true >}}

FIP Coupons and FIP 50 / FIP 75 Tickets are valid on SNCF services. For cross-border journeys on local trains, either a continuous FIP 50 / FIP 75 Ticket or FIP Coupons for both countries are required. For international long-distance services (`TGV` or `ICE`), global fares apply (see [International TGV inOui / ICE trains](#international-tgv-inoui--ice-trains)).

## Train Categories and Reservations

Reservations are mandatory on all `TGV`, almost all `IC` trains, and some regional trains (`TER`). FIP is not valid on OUIGO trains. For trains requiring reservations, the FIP 50 / FIP 75 Ticket price always includes a reservation.

At SNCF stations, the platform is usually announced 20 minutes before departure.[^7]

### Long-distance

{{% train-category
    id="tgv-inoui"
    title="Train à grande vitesse inOui (TGV inOui) / TGV Lyria"
    type="highspeed"
    fip_accepted=true
    reservation="required"
    route_overview_url="https://www.sncf-connect.com/assets/media/2021-05/2014_axes-tgv_0.pdf"
%}}

The `TGV` inOui is SNCF Voyageurs's high-speed train, connecting many cities in France and international destinations (e.g. Munich, Frankfurt am Main, Barcelona, Luxembourg, Brussels, Milan). Additionally, `TGV` Lyria trains run from France to Switzerland (Basel, Zurich, Lausanne, Geneva).

Access to the platform (at stations with platform barriers) and to the trains is possible up to two minutes before departure. The doors close two minutes before departure. The ticket should be kept ready, as staff may check it before boarding the train.[^7] These rules do not apply in Germany.[^8]

{{< confusion france >}}
SNCF also operates low-cost long-distance trains under the OUIGO brand, but these are not valid with FIP.
{{< /confusion >}}

{{< highlight important >}}
Special conditions apply for international connections, see [International TGV inOui / ICE trains](#international-tgv-inoui--ice-trains).
{{< /highlight >}}

#### Reservations

Prices differ between peak and off-peak trains for national journeys. The classification is not publicly available.

|                   | 1st class | 2nd class |
| ----------------- | --------- | --------- |
| National Off-peak | €2        | €2        |
| National Peak     | €16       | €11       |

{{% /train-category %}}

{{% train-category
    id="ouigo"
    title="OUIGO (Grande Vitesse / Train Classique)"
    type="highspeed"
    fip_accepted=false
    reservation="required"
%}}

OUIGO (Grande Vitesse) is SNCF's low-cost high-speed train connecting numerous cities in France and some international destinations. There are also OUIGO Classique trains composed of conventional coaching stock.

Access to the train is no longer guaranteed five minutes before departure.[^7]

{{< confusion france >}}
SNCF also operates `TGV` trains under the inOui brand, which are valid with FIP.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="ice"
    title="Intercity-Express (ICE)"
    type="highspeed"
    fip_accepted=true
    reservation="required"
%}}

International high-speed trains operated by SNCF in cooperation with Deutsche Bahn, running between France (Paris Est, Strasbourg) and Germany (Karlsruhe, Mannheim, Frankfurt am Main, Erfurt, Halle (Saale) and Berlin or Stuttgart and Munich). In July and August, there are also [direct trains between Frankfurt (Main) and Bordeaux on Saturdays](https://www.bahn.de/angebot/urlaub/bahnreisen/summerrail/bordeaux).

Access to the platform (at stations with platform barriers) and to the trains is possible up to two minutes before departure. The doors close two minutes before departure. The ticket should be kept ready, as staff may check it before boarding the train.[^7] These rules do not apply in Germany.[^8]

{{< highlight important >}}
Special conditions apply for international connections, see [International TGV inOui / ICE trains](#international-tgv-inoui--ice-trains).
{{< /highlight >}}

#### Reservations

Prices differ between peak and off-peak trains for national journeys. The classification is not publicly available.

|                   | 1st class | 2nd class |
| ----------------- | --------- | --------- |
| National Off-peak | €2        | €2        |
| National Peak     | €16       | €11       |
| International     | €40       | €20       |

{{% /train-category %}}

{{% train-category
    id="intercites"
    title="Intercité (IC)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Intercity trains operated by SNCF, connecting various cities in France, mostly requiring reservations.

On the [Intercités website](https://www.sncf-voyageurs.com/en/voyagez-avec-nous/en-france/intercites/nos-destinations-intercites/) of SNCF, you can find a list of routes with and without mandatory reservations. Alternatively, you can use the [train search](https://www.sncf-voyageurs.com/en/voyagez-avec-nous/horaires-et-itineraires/recherche-de-train/) on the SNCF website to check the reservation requirements for each train number.

Access to the platform (at stations with platform barriers) and to the trains is possible up to two minutes before departure. The doors close two minutes before departure. The ticket should be kept ready, as staff may check it before boarding the train.[^7]

#### Reservations

Prices differ between peak and off-peak trains for national journeys. The classification is not publicly available.

|                   | 1st class | 2nd class |
| ----------------- | --------- | --------- |
| National Off-peak | €2        | €2        |
| National Peak     | €16       | €11       |

{{% /train-category %}}

{{% train-category
    id="intercites-de-nuit"
    title="Intercité de nuit"
    type="sleeper"
    fip_accepted=true
    reservation="required"
%}}

SNCF night trains within France. International Nightjet connections ended in December 2025.

#### Reservations

|          | Seat car | Sleeping car / Couchette |
| -------- | -------- | ------------------------ |
| National | €2       | €20                      |

There is no distinction between peak and off-peak trains for Intercité de nuit.

{{% /train-category %}}

### Regional

{{% train-category
    id="ter"
    title="Train express régional (TER)"
    type="regional"
    fip_accepted=true
    reservation="partially-required"
%}}

`TER` is SNCF's regional train, connecting various cities in France.
Some lines from Paris require reservations, see [Reservation requirement in regional trains](#reservation-requirement-in-regional-trains).

Access to the platform (at stations with platform barriers) and to the trains is possible up to two minutes before departure. The doors close two minutes before departure. The ticket should be kept ready, as staff may check it before boarding the train.[^7]

{{< confusion france >}}
On the Marseille – Nice route, Transdev operates the trains, so FIP is not accepted. However, on the Marseille – Toulon route, SNCF trains are also used, where FIP is accepted. Prior verification of the operator is essential here.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="rer"
    title="Réseau Express Régional (RER)"
    type="regional"
    fip_accepted=partially
    reservation="not-possible"
%}}

RER is a suburban train operated by SNCF in Île de France (Greater Paris) and surrounding cities.

{{< highlight important >}}
FIP is only valid on certain RER lines, see [Trains in Greater Paris](#trains-in-greater-paris)
{{< /highlight >}}

{{% /train-category %}}

{{% train-category
    id="lex"
    title="Léman-Express (LEX / L)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
    route_overview_url="https://www.lemanexpress.com/en/les-6-lignes-lex/"
%}}

In the Geneva area, cross-border regional trains operate under the name Léman Express, run by SBB and SNCF.

In the SNCF timetable information, Léman Express connections are displayed as `LEX` + line number (L1, L2, etc.). In the SBB timetable information, the trains are sometimes displayed as `RL`, and occasionally as `TER`.

Within France and within Switzerland, FIP discounts apply as usual. On cross-border journeys, FIP is only valid when travelling via the Annemasse border point. For cross-border journeys between La Plaine and Bellegarde (Gr), regular fare tickets must be purchased. [^9]<sup>, </sup>[^10]

{{% /train-category %}}

{{% train-category
    id="bus"
    title="Bus"
    type="bus"
    fip_accepted=partially
    reservation="not-possible"
%}}

FIP discounts also apply on buses operated by SNCF, except for long-distance buses (e.g. BlaBlaCar Bus). On rail replacement buses, FIP discounts apply when they replace a train on which FIP would have been valid. [^1]

{{% /train-category %}}

## Ticket and Reservation Purchase

### Online

Domestic journeys unfortunately cannot be purchased online.

{{% booking id="sncf-connect"
    subtitle="Only for SNCF employees"
    fip_global_fare=nil
/%}}

{{% booking id="db-website-fip-db"
    subtitle="Cross-border FIP 50 Tickets for TGV/ICE and regional trains between Germany and France, with ticket valid only for the French section. Only for Deutsche Bahn employees."
    reservations=false
/%}}

{{% booking id="db-website-fip-international"
    subtitle="Cross-border FIP 50 Tickets for regional trains between Germany and France for the entire route (not valid in the country of issue of the FIP Card)."
    reservations=false
/%}}

{{% booking id="sncb-website"
    subtitle="Cross-border tickets with FIP Coupon for SNCB"
/%}}

### By Phone

{{% booking id="sncf-phone" /%}}

{{% booking id="ns-phone"
    classes.first="€ 2 / € 16"
    classes.second="€ 2 / € 11"
/%}}

{{% booking id="db-phone-fip-db"
    subtitle="Cross-border FIP 50 Tickets for TGV/ICE and regional trains between Germany and France, with ticket valid only for the French section. Only for Deutsche Bahn employees."
    reservations=false
/%}}

### On-Site

{{% booking id="sncf-ticket-office" /%}}

{{% booking id="sncf-nomad-ticket-machine"
    subtitle="Likely only for NOMAD TER trains"
/%}}

{{% booking id="zou-ticket-office" /%}}

{{% booking id="transilien-ticket-office"
    subtitle="For trains in Greater Paris"
/%}}

{{% booking id="cfl-ticket-office"
    classes.first="€ 2 / € 16"
    classes.second="€ 2 / € 11"
/%}}

{{% booking id="dsb-ticket-office"
    classes.first="€ 2 / € 16"
    classes.second="€ 2 / € 11"
/%}}

{{% booking id="sncb-ticket-office"
    classes.first="€ 2 / € 16"
    classes.second="€ 2 / € 11"
/%}}

{{% booking id="ns-ticket-office"
    classes.first="€ 2 / € 16"
    classes.second="€ 2 / € 11"
/%}}

{{% booking id="sbb-ticket-office"
    subtitle="Booking only possible for SBB and SNCF employees"
    classes.first="€ 2 / € 16"
    classes.second="€ 2 / € 11"
/%}}

{{% booking id="db-ticket-office"
    subtitle="For cross-border TGV/ICE trains between Germany and France"
    reservations=nil
%}}
At DB Reisezentrum, cross-border FIP 50 Tickets for TGV/ICE trains between Germany and France can be purchased.
{{% /booking %}}

### On the Train

FIP tickets cannot be purchased on board.

## Discounts

{{< children-discount >}}

| Age                                | Discount           |
| ---------------------------------- | ------------------ |
| {{< icon "stroller" >}} 0–3 years  | Free of charge[^6] |
| {{< icon "person" >}} from 4 years | Regular price      |

### Forfait Bambin

Children under 4 travel free of charge on an adult's lap, without a booked seat, on `TGV` inOui, `TER` and Intercités trains; this must be mentioned when booking, and only one child per passenger is permitted. If a separate seat is preferred, the _Forfait Bambin_ is available at a fixed price of €9. On OUIGO, children under 4 also travel free of charge on an adult's lap; a child's own seat is available for €8 on OUIGO Grande Vitesse and €5 on OUIGO Vitesse Classique. In all cases, the child's age must be proven with a form of ID.[^6]

### Avantage Adulte Card

The _Avantage Adulte_ card offers a 60% discount for accompanying children aged 4 to 11.[^6]

### Familles Nombreuses Card

Large families with 3 or more children can request the _Familles Nombreuses_ card. [More information](https://www.sncf-connect.com/en-en/help/offer-children-and-families#ancre-11001)[^6]

## Special Tariff Conditions

### Reservations requirement in regional trains

On some `TER` regional train lines there is a reservation requirement. This applies only to journeys to or from Paris. There is no reservation requirement for all other journeys. [^2]

This reservation requirement applies to the following lines:

#### Normandie TER NOMAD _Krono +_ trains:

- Paris – Rouen – Le Havre
- Paris – Caen – Cherbourg
- Paris – Caen
- Paris – Trouville-Deauville

#### Normandie TER NOMAD _Krono_ trains:

- Paris – Argentan – Granville
- Paris – Dieppe

For these trains, reservations can be purchased on-site at the [SNCF Nomad ticket machines](#sncf-nomad-ticket-machine).

#### TER Grand Est

- Line 1: Paris – Épernay – Châlons – Strasbourg
- Line 4: Paris – Troyes – Chaumont – Mulhouse

### International TGV inOui / ICE trains

{{% train-category
    id="tgv-ice-germany"
    title="TGV/ICE trains to Germany"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

International `TGV` and `ICE` trains are reservation-required in the French section. In Germany, reservations are not required and FIP Coupons are valid.

For journeys within France, the standard domestic `TGV` reservation fees apply. International journeys require a cross-border reservation:

|                        | 1st class | 2nd class |
| ---------------------- | --------- | --------- |
| Within France Off-peak | €2        | €2        |
| Within France Peak     | €16       | €11       |
| International          | €40       | €20       |

For the direct trains between Frankfurt (Main) and Bordeaux in July and August, DB does not sell FIP 50 / FIP 75 Tickets for the journey within France. However, using them with an FIP Coupon and an SNCF reservation is possible. [^5]

Some `TGV` trains run from Paris to Freiburg and are operated entirely by SNCF, including within Germany. Only SNCF is listed as the operator for these trains, see [Identify train operators and search connections](/country/germany#fip-information). On these trains, DB Coupons and national travel concessions for DB employees are not valid in Germany. Instead, SNCF FIP Global Fare tickets can be purchased.

{{% /train-category %}}

{{% train-category
    id="tgv-italy-spain-belgium"
    title="TGV trains to Italy, Spain, and Belgium"
    type="highspeed"
    fip_accepted=partially
    reservation="required"
%}}

International `TGV` services from France to Italy, Spain, or Belgium are reservation-required throughout and FIP Coupons are not valid. Instead, FIP Global Fares can be purchased, which can be expensive (up to €130).

{{% /train-category %}}

{{% train-category
    id="tgv-luxembourg"
    title="TGV trains to Luxembourg"
    type="highspeed"
    fip_accepted=partially
    reservation="required"
%}}

Cross-border `TGV` connections from France to Luxembourg require reservations for the entire journey, and FIP Coupons are not valid. Instead, FIP Global Fares can be purchased.

Prices as of 2026: [^4]

|                        | 1st class | 2nd class |
| ---------------------- | --------- | --------- |
| Paris – Luxembourg     | €61       | €88       |
| Marseille – Luxembourg | €74       | €113      |

{{% /train-category %}}

{{% train-category
    id="tgv-lyria"
    title="TGV Lyria trains to Switzerland"
    type="highspeed"
    fip_accepted=partially
    reservation="partially-required"
%}}

International `TGV` Lyria services from France to Switzerland are reservation-required in the French section and FIP Coupons are not valid. FIP Global Fares can be purchased. In Switzerland, reservations are not required and FIP Coupons are valid.

{{% /train-category %}}

### SNCF Région Nord

NS and SNCB employees can apply for FIP Coupons for Région Nord in addition to those for the entire SNCF network. More information is available on the [FIP Application](/general/fip-validity/) page. The area of validity is shown on the following map.

![[SNCF Région Nord area of validity (full screen)](/en/operator/sncf/sncf_nord.webp) [^11]](sncf_nord.webp)

### Trains in Greater Paris

Île-de-France Mobilités (ÎDF Mobilités) coordinates various transport operators in Greater Paris, including RATP and SNCF.

RATP operates the Paris Métro, bus lines, and part of the RER network. SNCF operates the rest of the RER network. FIP discounts do not apply on RATP services.

{{% train-category
    id="rer-paris"
    title="RER trains"
    type="regional"
    fip_accepted=partially
%}}

Some RER lines are operated by SNCF. FIP discounts apply on the following sections:

- RER Line A – only branches A3 & A5 west of Nanterre Préfecture to Poissy or Cergy-le-Haut
- RER Line B – only branches B3 & B5 north of Gare du Nord to Aéroport Charles de Gaulle or Mitry-Claye
- RER Line C – entire line
- RER Line D – entire line
- RER Line E – entire line

Note: For journeys between Gare du Nord and Châtelet – Les Halles, only SNCF-operated RER Line D can be used. FIP discounts are not valid on RATP-operated RER Line B on the same section.

Access to some stations is restricted by ticket barriers. When using FIP Coupons, a temporary access pass is required, see [Ticket barriers](#ticket-barriers).

{{% /train-category %}}

{{% train-category
    id="transilien"
    title="Transilien trains"
    type="regional"
    fip_accepted=true
%}}

FIP discounts apply on all Transilien lines H, J, K, L, N, P, R, U, and V.

Access to some stations is restricted by ticket barriers. When using FIP Coupons, a temporary access pass is required, see [Ticket barriers](#ticket-barriers).

{{% /train-category %}}

{{% train-category
    id="trams-paris"
    title="Trams"
    type="tram"
    fip_accepted=false
%}}

FIP discounts do not apply on trams in Greater Paris.[^3]

{{% /train-category %}}

#### Ticket barriers

{{% float-image
    src="contramarquedePassage.webp"
    alt="Contramarque de Passage"
    width="60%"
    position="right"
%}}
Discounted FIP tickets for `RER` and Transilien trains can only be purchased at Transilien ticket counters. When using these services with an SNCF FIP Coupon, a free _Contremarque de Passage_ (temporary access card) must be collected at the Transilien ticket counter for each journey. Usually, only a few are issued at a time.

They are issued exclusively at Transilien ticket counters and not at machines or at ticket counters operated by other operators.
{{% /float-image %}}

{{% highlight tip %}}
Since December 2026, Transilien no longer issues paper tickets. Ticket barriers that accepted paper tickets have been removed. For SNCF staff, reduced-rate tickets (50 %) are issued on the _Navigo Easy_ card. The card is reusable and only has to be purchased once ([more information from Île-de-France Mobilités](https://www.iledefrance-mobilites.fr/en/titres-et-tarifs/supports/passe-navigo-easy)). The reduced-rate tickets can then also be bought in the app.

It has not yet been officially confirmed whether FIP tickets and the _Contremarque de Passage_ for FIP Coupons are also available on the _Navigo Easy_ card.

More information in the [FIP Guide Community](https://discord.com/channels/1250522473188032512/1574356292934303764)
{{% /highlight %}}

{{% highlight important %}}
Many stations with ticket barriers are not staffed. While there are help intercoms, they work unreliably. Without the _Contremarque de Passage_ (temporary access card), there is often no way to gain access to the stations.
{{% /highlight %}}

### Connections

#### HOTNAT

If a connecting train is missed at the stations Paris, Brussels, Cologne, Munich, Basel, or Zurich, HOTNAT can be used.

This operator is part of HOTNAT (Hop on the Next Available Train). [More information in the FAQ.](/general/faq/#hotnat)

#### AJC

This operator is part of AJC (Agreement on Journey Continuation). [More information in the FAQ.](/general/faq/#ajc)

### Rail Replacement Buses

On rail replacement buses, FIP discounts apply when they replace a train on which FIP would have been valid.

## Recommendations

{{% highlight tip %}}
SNCF is not the easiest railway company for FIP, as reservations are often required. It is recommended to plan journeys at least a few days in advance, as trains may be fully booked. However, SNCF is known for fast connections from Paris in all directions, e.g. the 406 km journey between Paris and Strasbourg takes only about 1 hour and 45 minutes.
{{% /highlight %}}

## Sources

[^1]: [Rail Delivery Group](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782262-france.html)

[^2]: [SNCF NOMAD](https://www.ter.sncf.com/normandie/tarifs-cartes/offre-krono-plus/reservation)

[^3]: [FIP Guide Community: Trams in Paris](https://discord.com/channels/1250522473188032512/1465705899158147072/1465705899158147072)

[^4]: [FIP Guide Community: TGV to Luxembourg](https://discord.com/channels/1250522473188032512/1456387852836274240)

[^5]: [FIP Guide Community: ICE Frankfurt–Bordeaux](https://discord.com/channels/1250522473188032512/1482738819982950462)

[^6]: [SNCF Connect – Children and Family Offers](https://www.sncf-connect.com/en-en/help/offer-children-and-families#ancre-11001)

[^7]: [SNCF Connect – Boarding Train](https://www.sncf-connect.com/en-en/help/boarding-train)

[^8]: [DB – Was muss ich bei meiner Reise mit der SNCF beachten?](https://www.bahn.de/faq/internationale-reise-sncf-was-beachten)

[^9]: [Rail Delivery Group – Léman Express](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782262-france.html#Leman)

[^10]: [FIP Guide Community – Léman Express](https://discord.com/channels/1250522473188032512/1441391294189408269/1452707469909561406)

[^11]: [FIP Guide Community – SNCF Région Nord area of validity](https://discord.com/channels/1250522473188032512/1476595712270663712/1477259763883573248)
