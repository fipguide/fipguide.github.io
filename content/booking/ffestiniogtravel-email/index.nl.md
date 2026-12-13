---
title: Ffestiniog Travel-e-mail
description: Boekingsinformatie voor boekingen per e-mail bij Ffestiniog Travel.
params:
  fee: 12% p.p. (min. £ 5, max. £ 60)
  fip_50: true
  fip_global_fare: true
  type: email
  email_templates:
    fip_global_fare:
      to: "rail@ffestiniogtravel.co.uk"
      subject: "FIP Global Fare booking request"
      body: |-
        Hello,

        I would like to request a quote for an FIP Global Fare ticket.

        Travel date: [Reisdatum]
        Preferred departure time: [Gewenste vertrektijd]
        Departure station: [Vertrekstation]
        Destination station: [Bestemmingsstation]
        Direction of travel: [Reisrichting]
        Passengers:
          Passenger 1:
            Name: [Naam (zoals in paspoort)]
          Passenger 2:
            Name: [Naam (zoals in paspoort)]
          [... Voeg indien nodig reizigers toe of verwijder ze]
        Class (according to FIP Card entitlement): [Klasse (volgens het recht op basis van de FIP-kaart)]
        Additional information: [Aanvullende informatie]

        Photo(s) of all passengers' FIP Cards are attached.

        [Voeg foto’s van de FIP-kaarten van alle reizigers toe]

        Thank you in advance.
        Kind regards,

        [Je naam]
    fip_50:
      to: "rail@ffestiniogtravel.co.uk"
      subject: "FIP 50 Ticket booking request"
      body: |-
        Hello,

        I would like to request a quote for a FIP 50 Ticket.

        Travel date: [Reisdatum]
        Preferred departure time: [Gewenste vertrektijd]
        Departure station: [Vertrekstation]
        Destination station: [Bestemmingsstation]
        Direction of travel: [Reisrichting]
        Passengers:
          Passenger 1:
            Name: [Naam (zoals in paspoort)]
          Passenger 2:
            Name: [Naam (zoals in paspoort)]
          [... Voeg indien nodig reizigers toe of verwijder ze]
        Class (according to FIP Card entitlement): [Klasse (volgens het recht op basis van de FIP-kaart)]
        Additional information: [Aanvullende informatie]

        Photo(s) of all passengers' FIP Cards are attached.

        [Voeg foto’s van de FIP-kaarten van alle reizigers toe]

        Thank you in advance.
        Kind regards,

        [Je naam]
---

Ffestiniog Travel heeft rechtstreeks toegang tot de boekingssystemen van veel spoorwegmaatschappijen en kan tickets aanbieden voor veel treinen in Europa. [^1]
Uitzonderingen zijn Frankrijk (SNCF) en Noorwegen (Vy Group).

Op verzoek stelt een medewerker een passend reisaanbod samen:

- Stuur de aanvraag in het Engels naar [rail@ffestiniogtravel.co.uk](mailto:rail@ffestiniogtravel.co.uk).
- Stuur eerst een foto van je FIP-kaart (of Staff Travel Card voor Safeguarded-medewerkers).
- **Er worden boekingskosten gerekend van 12% per persoon van de boekingswaarde (minimaal £ 5, maximaal £ 60).**

{{% booking-section "fip_global_fare" %}}

## FIP Global Fare

Je kunt via Ffestiniog Travel Eurostar-tickets kopen.
{{% /booking-section %}}

[^1]: [Feedback: boeken van FIP-kortingstickets](https://github.com/fipguide/fipguide.github.io/issues/710)
