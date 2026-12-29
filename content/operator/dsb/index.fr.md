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
  - message: "Ajout de l’accès aux salons DSB 1' à Copenhague, Aarhus et Odense avec des Coupons FIP et Billets FIP 50 de 1re classe."
    date: 2026-12-01
  - message: "Suppression de l’indication non confirmée selon laquelle les Billets FIP seraient valables sur les ferries Scandlines."
    date: 2026-09-20
  - message: "Ajout des âges limites et des règles pour les enfants."
    date: 2026-09-19
  - message: "Les lignes DSB Vores Tog du Jutland et de Fionie, auparavant exploitées par GoCollective, sont accessibles avec FIP depuis le 1er septembre."
    date: 2026-09-03
  - message: "Ajout du supplément à bord et des horaires du petit-déjeuner chez DSB."
    date: 2026-08-09
  - message: "Ajout de HOTNAT et d’AJC."
    date: 2026-07-13
  - message: "Ajout de la liaison directe Copenhague–Prague en RJ."
    date: 2026-07-07
  - message: "Ajout de la hotline FIP de DB."
    date: 2026-06-13
  - message: "Mise à jour du message DSB concernant les trains régionaux."
    date: 2026-05-13
  - message: "Précisions sur la validité FIP dans les bus et les bus de remplacement."
    date: 2026-05-04
  - message: "Trains Hambourg–Copenhague reclassés de EC à ECE et précisions sur les règles de réservation."
    date: 2025-12-28
  - message: "Ajout d’informations FIP sur DSB."
    date: 2025-05-07
---

La DSB (Danske Statsbaner) est la compagnie ferroviaire publique du [Danemark](/country/denmark "Danemark"). Elle exploite la majorité du trafic voyageurs sur le réseau ferroviaire danois. Sous le nom d'exploitation « DSB Vores Tog », elle exploite également des services ferroviaires dans le Jutland central et occidental et sur l'île de Fionie depuis le 1er septembre 2026. [^4]

## Résumé

- Les Billets FIP 50 et les Coupons FIP sont acceptés.
- Les réservations ne sont généralement pas obligatoires.

## Validité des Billets FIP

{{< fip-validity type="fip-coupon" status="valid" >}}

{{< fip-validity type="fip-reduced-ticket" status="valid" subtitle="FIP 50" >}}

Les Coupons FIP et Billets FIP 50 sont valables sur les trains DSB. Pour les trajets transfrontaliers, un Billet FIP 50 couvrant l’ensemble du trajet ou des Coupons FIP valables dans les deux pays sont requis.

## Catégories de trains et réservations

Au Danemark, les réservations sont possibles mais non obligatoires. Sur les trajets transfrontaliers avec l’Allemagne, notamment les `ECE` et `RAIL JET` Hambourg — Copenhague, la réservation est souvent obligatoire en été. Si la réservation est effectuée à bord du train, un supplément de 50 DKK par réservation sera perçu.

{{% train-category
    id="intercity-lyn"
    title="IntercityLyn (ICL)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Les trains IntercityLyn sont les plus rapides de la DSB. Ils circulent jusqu’à 180 km/h, avec peu d’arrêts, et relient les grandes villes comme Aalborg, Aarhus et Copenhague.

{{% /train-category %}}

{{% train-category
    id="intercity"
    title="Intercity (IC)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Similaires aux ICL mais avec plus d’arrêts et une vitesse inférieure. Ils desservent aussi Flensburg (Allemagne).

{{% /train-category %}}

{{% train-category
    id="ece"
    title="Eurocity-Express (ECE)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Trains transfrontaliers entre Hambourg et Copenhague, via Padborg, Kolding et Odense.

#### Réservations

Réservation conseillée et généralement obligatoire en été.

{{% /train-category %}}

{{% train-category
    id="rj"
    title="Railjet (RAIL JET)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Les trains Railjet circulent en trafic transfrontalier sur la liaison entre Copenhague et Prague via Hambourg et Berlin.

Dans la recherche d’itinéraire de la DSB, ces trains sont affichés comme `RAIL JET`, dans d’autres systèmes d’information comme celui de la DB ils sont affichés comme `RJ`.

#### Réservations

Une réservation est recommandée pour les trajets transfrontaliers et généralement obligatoire en haute saison (été).

{{% /train-category %}}

{{% train-category
    id="regional"
    title="Train régional (R / RE)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Trains régionaux desservant toutes les gares hors du réseau S-tog de Copenhague.

À compter du 1er septembre 2026, les itinéraires de DSB Vores Tog (anciennement GoCollective) dans le Jutland central et occidental et sur l'île de Fionie peuvent également être utilisés. [^4]

{{< confusion denmark >}}
D’autres opérateurs utilisent aussi la catégorie `R` — vérifiez toujours que le train est bien exploité par DSB. \
Les trains marqués `RA` ne sont pas exploités par DSB et ne sont donc pas inclus dans FIP. \
Les trains marqués `RE` sont généralement exploités par DSB.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="s-tog"
    title="S-tog (S)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Le réseau S-tog de Copenhague est également exploité par DSB. Trains fréquents, desservant toutes les stations, comparables aux `RER` ou S-Bahn.

{{% /train-category %}}

{{% train-category
    id="bus"
    title="Bus"
    type="bus"
    fip_accepted=false
    reservation="not-possible"
%}}

Les réductions FIP ne sont pas valables dans les bus. Dans les bus de remplacement ferroviaire, les réductions FIP sont valables lorsqu’ils remplacent un train dans lequel le FIP aurait été valable.

{{% /train-category %}}

## Achat de billets et réservations

### En ligne

{{% booking id="dsb-website"
    subtitle="Uniquement pour les trajets nationaux"
/%}}

{{% booking id="dsb-international-website"
    subtitle="Pour les trajets nationaux et transfrontaliers"
/%}}

{{% booking id="db-website"
    subtitle="Pour les trajets nationaux et transfrontaliers"
/%}}

{{% booking id="oebb-website"
    subtitle="Pour les trajets nationaux et transfrontaliers"
/%}}

{{% booking id="db-website-fip-db"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et le Danemark, avec part de billet uniquement pour la section danoise. Réservé aux employés de la Deutsche Bahn."
/%}}

{{% booking id="db-website-fip-international"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et le Danemark pour l’ensemble du trajet (pas de validité dans le pays d’émission de la Carte FIP)"
/%}}

### Par téléphone

{{% booking id="db-phone-fip-db"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et le Danemark, avec part de billet uniquement pour la section danoise. Réservé aux employés de la Deutsche Bahn."
/%}}

### En gare

{{% booking id="dsb-ticket-office" /%}}

{{% booking id="db-ticket-office"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et le Danemark"
/%}}

{{% booking id="sbb-ticket-office"
    reservations=nil
/%}}

## Réductions

{{< children-discount >}}

| Âge                                      | Réduction                                                                     |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| {{< icon "child_care" >}} 0–11 ans       | Gratuit pour deux enfants accompagnés par un adulte avec un billet valide[^3] |
| {{< icon "child_hat" >}} 12–15 ans       | Réduction de 50 %[^3]                                                         |
| {{< icon "person" >}} à partir de 16 ans | Tarif normal[^3]                                                              |

## Conditions tarifaires spéciales

### Possibilité d’interrompre le trajet

Avec un Billet FIP 50, le trajet peut être interrompu, mais cela doit être validé par le personnel du train.[^1]

### Services de remplacement ferroviaire

Dans les bus de remplacement ferroviaire, les réductions FIP sont valables lorsqu’ils remplacent un train dans lequel le FIP aurait été valable.

### Aéroport de Copenhague

Les titres FIP ne sont pas valables sur les trains Øresundståg entre Copenhague H et l’aéroport de Copenhague.

### FIP 50 à Copenhague et Aarhus

Les Billets FIP 50 ne peuvent pas être émis pour des trajets uniquement internes à la région de Copenhague ou au secteur Aarhus-Grenaa. Seuls les trajets au-delà de ces régions sont autorisés. Les Coupons FIP, eux, restent valables partout, y compris dans ces zones.

### Correspondances - AJC

Cet opérateur fait partie de l’AJC (Agreement on Journey Continuation). [Plus d’informations dans la FAQ.](/general/faq/#ajc)

## Accès aux salons

Les salons DSB 1′ se trouvent aux gares de Copenhague-Central, Aarhus-Central et Odense. Les Coupons FIP et les Billets FIP 50 de 1re classe donnent accès aux salons. Consultez la [page d’information des salons DSB 1′](https://www.dsb.dk/en/all-about-the-journey/at-the-station/dsb1-lounge) pour plus de détails.[^2]

## Recommandations

{{% highlight tip %}}
La DSB offre un service fiable et confortable. La 1ʳᵉ classe est particulièrement avantageuse pour les voyageurs FIP : boissons chaudes, eau, snacks à volonté et petit-déjeuner le matin entre 5 h et 9 h 30. Une boisson gratuite (café, thé, eau) est aussi offerte dans les magasins 7/11 de gare. [^2]
{{% /highlight %}}

## Sources

[^1]: [Rail Delivery Group](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782261-denmark.html)

[^2]: [DSB 1’](https://www.dsb.dk/en/all-tickets/dsb1-addon)

[^3]: [DSB – Explore Denmark by Train](https://www.dsb.dk/en/explore-denmark-by-train/)

[^4]: [DSB Vores Tog](https://www.dsb.dk/om-dsb/presse/nyheder/gocollectives-tog-bliver-til-vores-tog--og-far-ny-direktor)
