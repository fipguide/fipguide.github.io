---
title: Hellenic Train-website / app
description: Boekingsinformatie voor de website en app van Hellenic Train.
params:
  classes:
    first: gratis
    second: gratis
  fip_50: true
  fip_global_fare: false
  reservations: true
  booking_link: https://newtickets.hellenictrain.gr/
  type: online
---

Hellenic Train biedt ook een [app](https://www.hellenictrain.gr/en/tickets-cards/tickets/hellenic-train-ticket-issuance/) waarmee je FIP 50-tickets kunt boeken.

{{% booking-section "fip_50" %}}

## FIP 50-tickets

Je kunt FIP 50-tickets boeken op de website en in de app.

## Boeken via de website

{{< float-image
    src="step-1.webp"
    alt="Taal selecteren"
    width="50%"
    position="right" >}}
**Stap 1**

Wijzig indien nodig de taal in Engels of Italiaans.
{{< /float-image >}}

{{< float-image
    src="step-2.webp"
    alt="Verbinding selecteren"
    width="50%"
    position="right" >}}
**Stap 2**

Selecteer een geschikte verbinding. In eerste instantie wordt de normale ticketprijs weergegeven.
Voer stationsnamen in de Engelse spelling in.
{{< /float-image >}}

{{< float-image
    src="step-3.webp"
    alt="FIP CARD selecteren"
    width="50%"
    position="right" >}}
**Stap 3**

Selecteer in de volgende stap ‘FIP CARD’ in het veld ‘Offer’ en voer het nummer van je FIP-kaart in.
Daarna wordt 50% korting toegepast op de normale ticketprijs.

Voor treinen waarvoor reserveren verplicht is, wordt gratis een reservering toegevoegd. Je kunt eventueel een zitplaats kiezen via de optie ‘Choose seat’.
{{< /float-image >}}

{{< highlight inofficial >}}
Bij aankoop van een ticket via de app van Hellenic Train kan de volgende melding verschijnen:

_“The purchase was completed successfully; however, an error occurred while sending the email. You can retrieve your ticket by accessing your customer area, or—if you made the purchase without logging in—by ​​using the ‘Retrieve Ticket’ function with your PNR/ticket code and email address, or your PNR and CP.”_

Deze fout treedt op ongeacht of de gebruiker is ingelogd; in beide gevallen wordt er geen bevestigingsmail verstuurd. Als de gebruiker is ingelogd, staat het ticket nog wel onder ‘My Trips’ in de app, maar worden het PNR en de herstelcode niet getoond. Als je zonder account boekt, lijkt het ticket verloren te gaan.

Er is een niet-officiële tool beschikbaar om dit probleem op te lossen en ticketgegevens weer te geven. Je vindt deze op GitHub:

https://github.com/MartinLangbecker/bookmarklets/tree/main/hellenic_train
{{< /highlight >}}
{{% /booking-section %}}

{{% booking-section "reservations" %}}

## Reserveringen

Voor IC-treinen kun je reserveringen kopen in combinatie met een FIP 50-ticket.
Reserveringen met FIP-coupons zijn niet online verkrijgbaar.
{{% /booking-section %}}
