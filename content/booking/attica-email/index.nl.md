---
title: Attica-e-mail
description: Boekingsinformatie voor boekingen per e-mail bij Attica.
params:
  fip_50: true
  reservations: false
  type: email
  email_templates:
    fip_50:
      to: "helpdesk@attica-group.com"
      subject: "FIP 50 Ticket booking request"
      body: |-
        Hello,

        I would like to book a FIP 50 Ticket. I attach the completed FIP reservation form to this email.

        Number of passengers: [Aantal reizigers]
        Passengers:
          Passenger 1:
            Name: [Naam (zoals in paspoort)]
          Passenger 2:
            Name: [Naam (zoals in paspoort)]
          [... Voeg indien nodig reizigers toe of verwijder ze]

        [Voeg het ingevulde FIP-reserveringsformulier toe]

        Thank you in advance.
        Kind regards,

        [Je naam]
---

Je kunt FIP 50-tickets per e-mail aanvragen.
Vul hiervoor het [FIP-reserveringsformulier](https://www.raildeliverygroup.com/files/Publications/services/rst/RST_90032_Attica.xls) in en stuur het naar:

helpdesk@attica-group.com
