---
title: E-mail aan International Rail Ltd.
description: Boekingsinformatie voor boekingen per e-mail bij International Rail Ltd.
params:
  fip_global_fare: true
  fip_50: true
  fip_75: true
  type: email
  fee: £ 10
  email_templates:
    fip_global_fare:
      to: "uktravel@bookmyrst.co.uk"
      subject: "FIP Global Fare booking request"
      body: |-
        Hello,

        I would like to request an offer for a FIP Global Fare ticket.

        Travel date: [Travel date]
        Preferred departure time: [Preferred departure time]
        Departure station: [Departure station]
        Destination station: [Destination station]
        Passengers:
          Passenger 1:
            Name: [Name (as in passport)]
          Passenger 2:
            Name: [Name (as in passport)]
          [... Add or remove passengers if needed]
        Class (according to FIP Card entitlement): [Class (according to FIP Card entitlement)]
        Additional information: [Additional information]

        Photo(s) of the FIP Card(s) for all travelers are attached.

        [Attach photo(s) of the FIP Card(s) for all travelers]

        Thank you in advance.
        Kind regards,

        [Your name]

    fip_50:
      to: "uktravel@bookmyrst.co.uk"
      subject: "FIP 50 Ticket booking request"
      body: |-
        Hello,

        I would like to request an offer for a FIP 50 Ticket.

        Travel date: [Travel date]
        Preferred departure time: [Preferred departure time]
        Departure station: [Departure station]
        Destination station: [Destination station]
        Passengers:
          Passenger 1:
            Name: [Name (as in passport)]
          Passenger 2:
            Name: [Name (as in passport)]
          [... Add or remove passengers if needed]
        Class (according to FIP Card entitlement): [Class (according to FIP Card entitlement)]
        Additional information: [Additional information]

        Photo(s) of the FIP Card(s) for all travelers are attached.

        [Attach photo(s) of the FIP Card(s) for all travelers]

        Thank you in advance.
        Kind regards,

        [Your name]
aliases:
  - uk_mail
  - uk-mail
---

{{% booking-section "fip_global_fare" %}}

## FIP Global Fare

Je kunt FIP Global Fare-tickets kopen via International Rail Ltd. Stuur hiervoor een e-mail naar [uktravel@bookmyrst.co.uk](mailto:uktravel@bookmyrst.co.uk). Boeken kan alleen in het Engels. Vermeld bij je aanvraag de volgende informatie:

- Reisdatum en -tijd
- Vertrek- en bestemmingsstation
- Aantal reizigers
- Reisklasse (volgens het recht op basis van de FIP-kaart)
- Foto van de FIP-kaart van alle reizigers
  {{% /booking-section %}}

{{% booking-section "fip_50" %}}

## FIP 50-tickets

Je kunt FIP 50-tickets kopen via International Rail Ltd. Stuur hiervoor een e-mail naar [uktravel@bookmyrst.co.uk](mailto:uktravel@bookmyrst.co.uk). Boeken kan alleen in het Engels. Vermeld bij je aanvraag de volgende informatie:

- Reisdatum en -tijd
- Vertrek- en bestemmingsstation
- Aantal reizigers
- Reisklasse (volgens het recht op basis van de FIP-kaart)
- Foto van de FIP-kaart van alle reizigers
  {{% /booking-section %}}

**Per boeking wordt £ 10 boekingskosten gerekend.**
