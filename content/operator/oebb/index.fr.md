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
  - message: "Précision : les Coupons FIP et Billets FIP 50 ne donnent pas accès aux salons ÖBB ; les voyageurs Nightjet avec une réservation en voiture-lits peuvent accéder aux salons NS International d’Amsterdam et de Rotterdam."
    date: 2026-12-01
  - message: "Précision : les catégories de classes concernent les Railjet ; suppression de la section en double des pages EN/FR."
    date: 2026-10-04
  - message: "Précision : les catégories de classes concernent les Railjet ; suppression de la section en double des pages EN/FR."
    date: 2026-10-04
  - message: "Ajout du supplément Brenner sur le site Web ÖBB."
    date: 2026-10-02
  - message: "Ajout des âges limites et des règles pour les enfants."
    date: 2026-09-19
  - message: "Renommage de Vienna Airport Lines en bus VAL."
    date: 2026-09-05
  - message: "Ajout de HOTNAT et d’AJC."
    date: 2026-07-13
  - message: "Ajout d’informations sur la réservation des trains transfrontaliers de SŽ."
    date: 2026-07-11
  - message: "Ajout de la hotline FIP de DB."
    date: 2026-06-13
  - message: "Suppression de Schneebergbahn."
    date: 2026-05-15
  - message: "Ajout d’informations temporaires sur la réservation par la hotline ÖBB en Allemagne."
    date: 2026-05-12
  - message: "Précisions sur la validité FIP dans les bus et les bus de remplacement."
    date: 2026-05-04
  - message: "Suppression de la section sur les bus IC d’ÖBB."
    date: 2026-02-13
  - message: "Mise à jour de la validité FIP dans les trains EC et RJ entre l’Italie et l’Autriche."
    date: 2026-01-10
  - message: "Ajout d’informations sur le trafic du corridor Salzbourg–Kufstein."
    date: 2026-01-07
---

Les ÖBB (Österreichische Bundesbahnen) sont la compagnie ferroviaire nationale d’[Autriche](/country/austria "Autriche") et l’opérateur ferroviaire le plus important du pays. Elle assure la majorité des services voyageurs.

## Résumé

- Les Coupons FIP et Billets FIP 50 sont acceptés.
- Attention aux trains d’autres opérateurs qui n’acceptent pas FIP.
- FIP non valable dans le train express `CAT` vers l’aéroport de Vienne.
- Règles spécifiques pour les trains vers l’Italie, les Nightjet et les trains auto.
- Le Coupon FIP ÖBB est aussi valable au Liechtenstein.

## Validité des Billets FIP

{{< fip-validity type="fip-coupon" status="valid" >}}

{{< fip-validity type="fip-reduced-ticket" status="valid" subtitle="FIP 50" >}}

Les coupons et Billets FIP 50 sont valables sur les trains ÖBB. Pour les trajets transfrontaliers, un Billet FIP 50 continu ou des Coupons FIP des deux pays sont nécessaires.

{{% highlight important %}}
Lors de l’utilisation d’un Coupon FIP, l’accès aux trains grandes lignes ÖBB en Autriche (`RJX`, `RJ`, `EC`, `ICE`, `IC`, `IR`, `D`) nécessite un supplément. Ce supplément peut être acheté à bord lors du contrôle des billets, ou bien aux guichets et distributeurs ÖBB. Il est valable pour un maximum de 2 jours, correspondant à la date du Coupon FIP. La réservation de siège n’est pas incluse dans le supplément et doit être achetée séparément. Avec un Billet FIP 50, aucun supplément n’est requis.

Coût : \
1ʳᵉ classe : 15 € \
2ᵉ classe : 10 €
{{% /highlight %}}

## Catégories de trains et réservations

### Trains grandes lignes

{{% train-category
    id="rj"
    title="Railjet (RJ) / Railjet Xpress (RJX)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Trains rapides nationaux et internationaux de la catégorie la plus élevée des ÖBB. Ils relient régulièrement les principales villes autrichiennes, ainsi que l’Allemagne, l’Italie, la Tchéquie, la Hongrie, la Slovaquie et la Suisse. Trois classes de confort et un bistro à bord. Les Railjet avec moins d’arrêts sont commercialisés comme Railjet Xpress.

Il existe trois classes de voyage :

- **Economy** : Comparable à la 2ᵉ classe. En Allemagne, les billets de 2ᵉ classe sont valables dans cette classe
- **First Class** : Comparable à la 1ʳᵉ classe. Une Carte FIP pour la 1ʳᵉ classe est nécessaire. En Allemagne, les billets de 1ʳᵉ classe sont valables dans cette classe
- **Business** : 1ʳᵉ classe avec boisson de bienvenue (à partir de l’Autriche / République tchèque) et compartiments privés. Non accessible avec le FIP Coupon hors d’Allemagne, même avec le supplément correspondant. En Allemagne, ces espaces sont accessibles avec un billet de 1ʳᵉ classe.

[Aperçu détaillé des classes sur le site web des ÖBB](https://www.oebb.at/en/reiseplanung-services/im-zug/abteile-komfortklassen)

Pour les Railjet vers l’Italie, un supplément est à payer à partir de la frontière italienne. Voir [Conditions spéciales](#conditions-tarifaires-spéciales).

{{< confusion austria >}}
`RJ` est aussi l’abréviation de RegioJet, où les Billets FIP ne sont pas valables.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="ic"
    title="Intercity (IC) / Intercity-Express (ICE)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

La plupart des trains `IC` sur les axes principaux ont été progressivement remplacés par les Railjet. Les `IC` circulent encore sur des lignes secondaires comme Graz – Linz, Graz – Salzburg, Graz – Innsbruck, Klagenfurt – Salzburg, Vienne – Gmunden – Stainach-Irdning, ainsi qu’en complément des Railjet sur la liaison Vienne–Lienz (Tyrol oriental). Il existe aussi des trains `IC` et `ICE` sur certaines liaisons internationales vers l’Allemagne en coopération avec la Deutsche Bahn, la section autrichienne étant exploitée par ÖBB.

{{< confusion austria >}}
Certains trains Regiojet sont désignés comme `IC` en Autriche, mais les Billets FIP n’y sont pas valables.
{{< /confusion >}}

#### Réservations

Les réservations sont parfois obligatoires pendant la haute saison (été) pour les liaisons internationales vers l’Allemagne, uniquement pour les trajets transfrontaliers.

{{% /train-category %}}

{{% train-category
    id="ir"
    title="InterRegio (IR)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

À partir d’août 2025, l’InterRegio `IR` devient une nouvelle catégorie de train grandes lignes sur les lignes secondaires, remplaçant en grande partie les liaisons `IC` existantes. Exemples : Graz – Unzmarkt ou Graz – Linz. L’objectif est de desservir des localités qui n’avaient jusqu’ici que peu ou pas de liaisons directes. Fréquence toutes les 2 ou 4 heures.

{{% /train-category %}}

{{% train-category
    id="ec"
    title="Eurocity (EC)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Trains internationaux vers les pays voisins, exploités par ÖBB en coopération avec d’autres compagnies ferroviaires. Certaines liaisons sont aussi désignées comme `IC`.

Pour les Eurocity vers l’Italie, un supplément est à payer à partir de la frontière italienne. Voir [Conditions spéciales](#conditions-tarifaires-spéciales).

{{% /train-category %}}

{{% train-category
    id="nj"
    title="Nightjet (NJ) / EuroNight (EN)"
    type="sleeper"
    fip_accepted=true
    reservation="required"
%}}

Trains de nuit ÖBB vers plusieurs pays européens. Wagons couchettes, wagons-lits et places assises, exploités à l’étranger en coopération avec d’autres compagnies.

{{< highlight important >}}
Les Coupons FIP nationaux pour les employés de la Deutsche Bahn ne sont pas acceptés en Allemagne. Si une partie du trajet Nightjet est en Allemagne (départ, arrivée ou transit), les employés DB doivent acheter un billet au Tarif Global FIP pour l’ensemble du trajet. Pour les trajets hors Allemagne avec Coupon FIP, une réservation/supplément pour les couchettes ou wagons-lits est nécessaire.
{{< /highlight >}}

**Tarif Global FIP :** oui \
_Astuce :_ Pour les trajets Allemagne–Italie, utiliser les Coupons FIP nationaux jusqu’à Salzbourg puis prendre le Nightjet pour éviter le Tarif Global FIP.

#### Réservations

Pour les Nightjet, il est possible de réserver/payer un supplément pour les couchettes et wagons-lits. Un Coupon FIP est requis pour chaque pays traversé. Sans Coupon FIP, il faut acheter un billet au Tarif Global FIP pour tout le trajet.

**Coût :** selon la ligne, la catégorie et l’occupation.

{{% /train-category %}}

{{% train-category
    id="d"
    title="D-Zug (D)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Les trains `D` sont principalement utilisés comme trains de renfort lors des périodes de forte affluence (vendredi et dimanche par exemple), généralement uniquement en 2ᵉ classe et sans confort particulier, car ils utilisent du matériel roulant plus ancien.

{{% /train-category %}}

### Trains régionaux

{{% train-category
    id="rex"
    title="Regionalexpress (REX) / Cityjet Xpress (CJX)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Train régional rapide avec moins d’arrêts et matériel moderne.

{{< confusion austria >}}
Certains Regionalexpress sont exploités par des compagnies privées où les Billets FIP ÖBB ne sont pas acceptés. En cas de doute, vérifier le transporteur sur le site de l’opérateur ou sur [bahn.de](https://int.bahn.de/fr/).
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="r"
    title="Regionalzug (R)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Train régional avec arrêts dans la plupart des gares.

{{< confusion austria >}}
Certains trains régionaux sont exploités par des compagnies privées où les Billets FIP ÖBB ne sont pas acceptés. En cas de doute, vérifier le transporteur sur le site de l’opérateur ou sur [bahn.de](https://int.bahn.de/fr/).

La désignation `R` est aussi utilisée dans les horaires ÖBB pour des trains touristiques où les Billets FIP ne sont pas valables. Ceux-ci sont signalés par une note « tarif spécial ».
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="s"
    title="Schnellbahn (S)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Train régional au moins toutes les heures, arrêt à toutes les gares. Comparable à un S-Bahn.

{{< confusion austria >}}
Certaines Schnellbahn sont exploitées par des compagnies privées où les Billets FIP ÖBB ne sont pas acceptés. En cas de doute, vérifier le transporteur sur le site de l’opérateur ou sur [bahn.de](https://int.bahn.de/fr/).

Exemples :

- S-Bahn Haute-Autriche : S5 Linz – Eferding (Linzer Lokalbahn)
- S-Bahn Salzbourg : S1 Salzburg – Lamprechtshausen, S11 Salzburg – Ostermiething (Salzburger Lokalbahn)
- S-Bahn Styrie : S11 Graz – Übelbach (Steiermarkbahn)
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

Les Billets FIP ne sont pas valables sur ÖBB Postbus. Dans les bus de remplacement ferroviaire, les réductions FIP sont valables lorsqu’ils remplacent un train dans lequel le FIP aurait été valable.

{{% /train-category %}}

## Achat de billets et réservations

### En ligne

{{% booking id="oebb-website" %}}
##### Supplément Brenner

{{% float-image
    src="oebb_brennerzuschlag.webp"
    alt="Détails de l'offre de supplément Brenner"
    width="25%"
    position="right"
%}}
Lors de la réservation, vous devez sélectionner l'option « Interrail Globalpass » dans la rubrique « Add discount » au moment de choisir les passagers. Lors de l'étape suivante de sélection de la liaison, choisissez l'option de billet « Aufpreis Brennerverkehr Passzuschlag 1 ».

Selon les modalités de l'offre, celle-ci s'adresse aux passagers titulaires d'un pass (Interrail, Eurail, pass réseau, etc.) valable pour l'intégralité du trajet. Cela inclut également les coupons FIP.
{{% /float-image %}}
{{% /booking %}}

{{% booking id="db-website" %}}
La réservation de trains directs (sans correspondance) est moins chère via ÖBB.
{{% /booking %}}

{{% booking id="db-website-fip-db"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et l’Autriche, avec part de billet uniquement pour la section autrichienne. Réservé aux employés de la Deutsche Bahn."
%}}
La réservation de trains directs (sans correspondance) est moins chère via ÖBB.
{{% /booking %}}

{{% booking id="db-website-fip-international"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et l’Autriche pour l’ensemble du trajet (non valables dans le pays d’émission de la Carte FIP)"
%}}
La réservation de trains directs (sans correspondance) est moins chère via ÖBB.
{{% /booking %}}

### Par téléphone

{{% booking id="oebb-phone"
    subtitle="Incl. réservation Nightjet"
/%}}

{{% booking id="db-phone-fip-db"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et l’Autriche, avec part de billet uniquement pour la section autrichienne. Réservé aux employés de la Deutsche Bahn."
%}}
La réservation de trains directs (sans correspondance) est moins chère via ÖBB.
{{% /booking %}}

### En gare

{{% booking id="oebb-ticket-office"
    subtitle="Incl. réservation Nightjet"
/%}}

{{% booking id="oebb-ticket-machine" /%}}

{{% booking id="db-ticket-office"
    subtitle="Billets FIP 50 transfrontaliers entre l’Allemagne et l’Autriche. Incl. réservation Nightjet"
%}}
La réservation de trains directs (sans correspondance) est moins chère via ÖBB.
{{% /booking %}}

{{% booking id="sbb-ticket-office"
    subtitle="Réservation de Billets FIP 50 réservée aux agents de la CFF et des ÖBB"
    classes.first="4 CHF"
    classes.second="4 CHF"
/%}}

{{% booking id="sz-ticket-office"
    subtitle="Pour les trains transfrontaliers entre la Slovénie et l’Autriche"
/%}}

### À bord du train

L’achat de billets à bord du train est possible si vous contactez immédiatement le contrôleur. Cependant, ces billets sont généralement plus chers que ceux achetés à l’avance dans d’autres points de vente. Sur les lignes S-Bahn, l’achat du billet avant l’embarquement est obligatoire.

## Réductions

{{< children-discount >}}

| Âge                                      | Réduction             |
| ---------------------------------------- | --------------------- |
| {{< icon "stroller" >}} 0–5 ans          | Gratuit[^2]           |
| {{< icon "child_care" >}} 6–14 ans       | Réduction de 50 %[^2] |
| {{< icon "person" >}} à partir de 15 ans | Tarif normal[^2]      |

À partir de 6 ans, lors d’un voyage avec un Coupon FIP sur les trains grandes lignes, le [supplément](#validite-des-billets-fip) doit être payé pour chaque enfant.

{{% highlight tip %}}
La carte ÖBB Vorteilscard Family à 21 € est vite rentabilisée avec enfants. \
[Voir sur oebb.at](https://www.oebb.at/en/tickets-kundenkarten/kundenkarten/vorteilscard)
{{% /highlight %}}

## Conditions tarifaires spéciales

### Trains vers l’Italie

Sur les trains grandes lignes internationaux d’Autriche vers l’Italie, les Coupons FIP ÖBB sont également acceptés dans la section italienne, en plus des Coupons FIP FS (pas sur les trains régionaux), mais un supplément doit être payé pour les deux. Ce supplément peut être acheté [en ligne](#oebb-website), à bord ou aux guichets ÖBB.

#### Brenner – Bozen – Vérone – Venise/Ancône/Bologne

Les Coupons FIP ÖBB ou FS sont valables dans la section italienne des trains `EC` et `RJ`. Pour les trajets à destination ou en provenance de l’Italie, ou entièrement en Italie, un supplément de 10 € (2ᵉ classe) ou 15 € (1ʳᵉ classe) doit être payé. Le [supplément ÖBB](/operator/oebb#validité-des-billets-fip) n’est pas appliqué sur la liaison du Brenner.

#### Railjet Tarvisio Boscoverde – Venise

Les Coupons FIP ÖBB ou FS sont valables dans la section italienne des trains `RJ`. Pour les trajets vers/depuis l’Italie ou entièrement en Italie, un supplément de 10 € (2ᵉ classe) ou 15 € (1ère classe) doit être payé. Le [supplément ÖBB](/operator/oebb#validité-des-billets-fip) n’est pas appliqué sur la liaison du Brenner.

### Ligne REX63 (Pamhagen – Neusiedl am See)

Sur la ligne REX63 entre Pamhagen et Neusiedl am See, les Billets FIP ÖBB et GySEV sont acceptés.

### Liechtenstein

La ligne ferroviaire au Liechtenstein est exploitée par les ÖBB. Les Billets FIP y sont valables selon les conditions autrichiennes et sans supplément (Feldkirchen–Buchs SG).

### Aéroport de Vienne : City Airport Train (CAT)

Les Billets FIP ne sont pas valables sur le `CAT` City Airport Train entre l’aéroport de Vienne et Wien Mitte.

Les Coupons FIP sont acceptés sur les trains locaux ÖBB de la ligne S-Bahn S7.

Les guichets ÖBB et `CAT` se trouvent dans le Terminal 3.

{{% highlight tip %}}
Si vous voyagez avec des tickets de transport public viennois classiques (par exemple, Tickets simples, tickets 24 heures ou tickets 7 jours via l’application WienMobil) sur la S-Bahn, ils ne sont valables que jusqu’à la limite de la ville à Schwechat. Pour la section entre Schwechat et l’aéroport, un ticket supplémentaire doit être acheté au guichet ou au distributeur. Les tickets WienMobil au tarif standard ne sont valables sur le `CAT` ou le Vienna Airport Bus (VAB) qu’avec le supplément CAT ou VAB dans l’application.
{{% /highlight %}}

### Trains auto

Les Billets FIP sont valables sur les trains auto ÖBB. Les frais de transport du véhicule sont en supplément et exclus de la réduction FIP.

### Autoschleuse Tauerntunnel (ASTB)

Avec un Coupon FIP, la navette auto du tunnel du Tauern (Böckstein–Mallnitz-Obervellach) peut être utilisée. Le véhicule doit être immatriculé au nom d’un des détenteurs du Coupon FIP pour être transporté gratuitement. Les passagers accompagnants sans Coupon FIP paient le tarif normal.

La réduction FIP 50 n’est pas disponible.

### Trafic de corridor Salzbourg – Kufstein

Les trains grandes lignes ÖBB circulent entre Salzbourg et Kufstein sur le réseau ferroviaire allemand sans arrêt. Les Coupons FIP ÖBB y sont valables.

### Distinction entre trains locaux et grandes lignes

À part le supplément pour le Coupon FIP, il n’y a pas de distinction entre les trains locaux et grandes lignes. Tous les billets, y compris les Billets FIP 50, sont valables sur tous les trains ÖBB.

### Possibilité d’interrompre le trajet

Arrêts intermédiaires sont possible uniquement pour les distances de 101 km ou plus et ne nécessite aucune formalité supplémentaire.

### Correspondances

#### HOTNAT

Si un train de correspondance est manqué dans les gares de Paris, Bruxelles, Cologne, Munich, Bâle ou Zurich, HOTNAT peut être utilisé.

Cet opérateur fait partie de HOTNAT (Hop on the Next Available Train). [Plus d’informations dans la FAQ.](/general/faq/#hotnat)

#### AJC

Cet opérateur fait partie de l’AJC (Agreement on Journey Continuation). [Plus d’informations dans la FAQ.](/general/faq/#ajc)

### Services de remplacement ferroviaire

Dans les bus de remplacement ferroviaire, les réductions FIP sont valables lorsqu’ils remplacent un train dans lequel le FIP aurait été valable.

## Accès aux salons

ÖBB exploite des salons dans plusieurs gares en Autriche. Les Coupons FIP et les Billets FIP 50 ne sont pas acceptés pour accéder aux salons ÖBB.

Les voyageurs Nightjet munis d’un Coupon FIP ou d’un Billet FIP 50 accompagné d’une réservation en voiture-lits peuvent accéder le jour du voyage aux [salons NS International – Regus Express d’Amsterdam et de Rotterdam](https://www.nsinternational.com/en/stations/nsinternational-lounge).

## Sources

[^1]: [Rail Delivery Group – Europe & FIP](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782238-austria-and-lichtenstein.html)

[^2]: [ÖBB – Voyager avec des enfants](https://www.oebb.at/en/reiseplanung-services/vor-ihrer-reise/mit-kindern-unterwegs)
