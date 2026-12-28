---
title: Stena Line-e-mail
description: Boekingsinformatie voor boekingen per e-mail bij Stena Line BV.
params:
  fip_50: true
  fip_global_fare: nil
  reservations: true
  type: email
  email_templates:
    fip_50:
      to: "contact.nl@stenaline.com"
      subject: "Aanvraag voor een FIP 50-ticket"
      body: |-
        Hallo,

        Ik wil graag een FIP 50-ticket boeken.
        Hieronder vind je mijn gegevens:

        Reisdatum: [Reisdatum]
        Reistijd: [Reistijd]
        Vertrekhaven: [Vertrekhaven]
        Aankomsthaven: [Aankomsthaven]
        Kajuitsoort: [Kajuitsoort (Standard, Superior of Deluxe)]
        Reizigers:
          Reiziger 1:
            Naam: [Naam (zoals in paspoort)]
            Geboortedatum: [Geboortedatum]
            Paspoortnummer en vervaldatum: [Paspoortnummer en vervaldatum]
          Reiziger 2:
            Naam: [Naam (zoals in paspoort)]
            Geboortedatum: [Geboortedatum]
            Paspoortnummer en vervaldatum: [Paspoortnummer en vervaldatum]
          [... Voeg indien nodig reizigers toe of verwijder ze]
        Aanvullende informatie: [Aanvullende informatie]

        Kopieën van de voor- en achterkant van de FIP-kaarten van alle reizigers zijn bijgevoegd.

        [Voeg kopieën van de voor- en achterkant van de FIP-kaarten van alle reizigers toe]

        Alvast bedankt.
        Met vriendelijke groet,

        [Je naam]
    reservations:
      to: "contact.nl@stenaline.com"
      subject: "Aanvraag voor een reservering"
      body: |-
        Hallo,

        Ik wil graag een reservering maken.
        Hieronder vind je mijn gegevens:

        Reisdatum: [Reisdatum]
        Reistijd: [Reistijd]
        Vertrekhaven: [Vertrekhaven]
        Aankomsthaven: [Aankomsthaven]
        Kajuitsoort: [Kajuitsoort (Standard, Superior of Deluxe)]
        Reizigers:
          Reiziger 1:
            Naam: [Naam (zoals in paspoort)]
            Geboortedatum: [Geboortedatum]
            Paspoortnummer en vervaldatum: [Paspoortnummer en vervaldatum]
          Reiziger 2:
            Naam: [Naam (zoals in paspoort)]
            Geboortedatum: [Geboortedatum]
            Paspoortnummer en vervaldatum: [Paspoortnummer en vervaldatum]
          [... Voeg indien nodig reizigers toe of verwijder ze]
        Nummer(s) van FIP-coupon(s): [Nummer(s) van de Stena Line BV FIP-coupon(s) voor de reis]
        Aanvullende informatie: [Aanvullende informatie]

        Alvast bedankt.
        Met vriendelijke groet,

        [Je naam]
aliases:
  - stena-line-email
---

Boeken bij Stena Line is eenvoudig via e-mail. Stuur je bericht in het Engels of Nederlands naar [contact.nl@stenaline.com](mailto:contact.nl@stenaline.com).
Vermeld de volgende informatie:

- Reisdatum en -tijd
- Geboortedatum
- Kajuitsoort (Standard, Superior of Deluxe)
- Namen van reizigers zoals vermeld in hun paspoort
- Paspoortnummer en vervaldatum
- **Alleen voor FIP 50-tickets:** FIP-kaart
- **Alleen voor reserveringen met FIP-coupon:** nummer van de Stena Line BV FIP-coupon voor de reis

Je ontvangt doorgaans twee e-mails van Stena Line. De eerste bevestigt je boekingsaanvraag. In de tweede staat een betaallink. Je moet vervolgens je creditcardgegevens invoeren.
Na betaling ontvang je een e-mail met de boekingsbevestiging. Deze geldt ook als je ticket; je moet natuurlijk ook je FIP-tickets meenemen.

{{% highlight important %}}
Je kunt alleen betalen via de betaallink op de dag waarop je de bijbehorende e-mail met het betaalverzoek ontvangt. De link verloopt om middernacht. Neem daarna opnieuw contact op met Stena Line.
{{% /highlight %}}

{{% booking-section "fip_50" %}}

## FIP 50-tickets

Je kunt FIP 50-tickets boeken.
{{% /booking-section %}}

{{% booking-section "reservations" %}}

## Reserveringen

Kajuitreserveringen zijn beschikbaar en verplicht voor nachtelijke overtochten.

{{< highlight important >}}
Voor reserveringen heb je ook het nummer nodig van de Stena Line BV FIP-coupon die je voor de reis wilt gebruiken. Je kunt daarom pas boeken zodra je de FIP-coupon hebt ontvangen.
{{< /highlight >}}
{{% /booking-section %}}
