---
title: DB
shortName: DB
country:
  - germany
content_images:
  - image.webp
aliases:
  - /booking/db-ticket-office
  - /booking/db-website
  - /booking/db-website-fip-db
  - /booking/db-website-fip-international
updates:
  - message: "Précision : les Coupons FIP et les Billets FIP 50 ne donnent pas accès aux salons DB."
    date: 2026-12-01
  - message: "Ajout d’informations sur la réservation via SNCF Connect."
    date: 2026-10-22
  - message: "Mise à jour des tarifs des voyages transfrontaliers réservés par téléphone auprès d’ÖBB."
    date: 2026-10-22
  - message: "Ajout de la catégorie de train Wangerooge–Harlesiel chez DB."
    date: 2026-10-15
  - message: "Précisions : les Billets FIP 50 ne sont pas disponibles sur les tarifs inter-réseaux du Bade-Wurtemberg, de Basse-Saxe et de Rhénanie-du-Nord-Westphalie ; validité FIP précisée sur les autres lignes DB Regio Bayern."
    date: 2026-10-14
  - message: "Ajout de MEX comme catégorie de train."
    date: 2026-10-09
  - message: "Ajout des réservations estivales vers le Danemark ; retrait de DB Regio Stuttgart après son intégration et précisions sur les TGV/ECE, la restauration à bord des ICE et l’ICE Portal."
    date: 2026-09-20
  - message: "Ajout des âges limites et des règles pour les enfants."
    date: 2026-09-19
  - message: "Suppression de l’obligation temporaire de réservation pour les ICE transfrontaliers."
    date: 2026-09-03
  - message: "Ajout d’informations sur l’annulation des billets FIP 50 et des réservations DB."
    date: 2026-08-17
  - message: "Ajout de HBX."
    date: 2026-08-17
  - message: "Précision : les réductions FIP sont valables sur les lignes de Regionalverkehre Start depuis son intégration à DB Regio le 1er août 2026."
    date: 2026-08-01
  - message: "Ajout de HOTNAT et d’AJC."
    date: 2026-07-13
  - message: "Ajout de la liaison directe Copenhague–Prague en RJ."
    date: 2026-07-07
  - message: "Ajout d’informations sur les réductions FIP pour la S-Bahn Mitteldeutschland (S5/X)."
    date: 2026-06-03
  - message: "Ajout d’informations sur les services Nightjet utilisant des voitures Intercity."
    date: 2026-05-23
  - message: "Ajout d’informations temporaires sur la réservation par la hotline ÖBB en Allemagne."
    date: 2026-05-12
  - message: "Ajout des lignes sans réductions FIP de DB Regio Stuttgart et DB Regio Bayern (agilis entre Nuremberg et Regensburg)."
    date: 2026-05-12
  - message: "Mise à jour du tarif de réservation ÖBB en Allemagne."
    date: 2026-05-09
  - message: "Précision sur la gratuité pour les enfants chez DB."
    date: 2026-05-04
  - message: "Précisions sur la validité FIP dans les bus et les bus de remplacement."
    date: 2026-05-04
  - message: "Ajout d’une obligation temporaire de réservation dans les trains ICE."
    date: 2026-04-25
  - message: "Restriction des options de réservation DB."
    date: 2026-02-19
  - message: "Ajout de l’obligation de réservation en été sur les trains ECE vers le Danemark."
    date: 2025-12-28
  - message: "Ajout de DB."
    date: 2025-12-19
---

La Deutsche Bahn (DB) est la plus grande entreprise ferroviaire d’[Allemagne](/country/germany "Allemagne") et exploite la majorité du trafic longue distance ainsi que de nombreuses liaisons régionales.

## Résumé

- Les Billets FIP 50 et les Coupons FIP sont acceptés
- Pas d’obligation de réservation sur le trafic national
- Dans le trafic régional, de nombreux opérateurs privés sans FIP

## Validité des Billets FIP

{{< fip-validity type="fip-coupon" status="valid" >}}

{{< fip-validity type="fip-reduced-ticket" status="valid" subtitle="FIP 50" >}}

Pour les trajets transfrontaliers, il faut soit un billet FIP 50 continu, soit des FIP Coupons des deux pays.

## Catégories de trains et réservations

Il n’existe pas d’obligation de réservation, sauf sur certaines liaisons transfrontalières pour le passage de frontière. Les trajets uniquement en Allemagne ne nécessitent pas de réservation.

### Longue distance

{{% train-category
    id="ice"
    title="Intercity-Express (ICE)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

L’`ICE` est un train à grande vitesse et la catégorie la plus élevée de la DB. Il relie les grandes villes allemandes à jusqu’à 300 km/h et circule aussi vers certains pays voisins. Les liaisons particulièrement rapides avec peu d’arrêts sont appelées `ICE Sprinter`.

#### Réservations

Réservation obligatoire pour les trajets transfrontaliers vers la France.

Par le passé, une obligation de réservation existait en été pour les trajets transfrontaliers vers l’Autriche, la Belgique et les Pays-Bas. Cela peut changer chaque année. L’obligation de réservation est indiquée dans la [recherche d’itinéraire de la DB](https://www.bahn.de).

{{% /train-category %}}

{{% train-category
    id="tgv"
    title="Train à grande vitesse (TGV)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Trains à grande vitesse transfrontaliers de la SNCF en coopération avec la DB. Ils relient Francfort, Mannheim, Karlsruhe, Sarrebruck, Stuttgart et Munich à Paris.

{{< confusion germany >}}
Quelques trains `TGV` circulent de Paris à Fribourg et sont entièrement exploités par la SNCF, y compris en Allemagne. Pour ces trains, seule la SNCF est indiquée comme exploitant, voir [Identifier l’exploitant du train et rechercher des liaisons](#informations-fip). Dans ces trains, les Coupons FIP DB et les réductions nationales pour les employés DB ne sont pas valables en Allemagne. À la place, des billets au Tarif Global FIP de la SNCF peuvent être achetés.
{{< /confusion >}}

#### Réservations

Réservation obligatoire pour les trajets transfrontaliers vers la France.

{{% /train-category %}}

{{% train-category
    id="rj"
    title="Railjet (RJ) / Railjet Xpress (RJX)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Trains internationaux de la catégorie la plus élevée.

Ils sont exploités par

- l’ÖBB en coopération avec la DB sur la liaison entre Munich, l’Autriche et l’Italie ou la Hongrie.
- les ČD en coopération avec la DB entre Hambourg, Berlin, Dresde et Prague. Certains trains sont prolongés jusqu’à Copenhague et circulent en plus en coopération avec la DSB.

Les Railjets avec moins d’arrêts sont commercialisés comme Railjet Xpress. Les trains disposent d’un bistro.

Il existe trois classes de voitures :

- **Economy** : Comparable à la 2ᵉ classe. En Allemagne, les billets de 2ᵉ classe sont valables dans cette classe
- **First Class** : Comparable à la 1ʳᵉ classe. Une Carte FIP pour la 1ʳᵉ classe est nécessaire. En Allemagne, les billets de 1ʳᵉ classe sont valables dans cette classe
- **Business** : 1ʳᵉ classe avec boisson de bienvenue (à partir de l’Autriche / République tchèque) et compartiments privés. Non accessible avec le FIP Coupon hors d’Allemagne, même avec le supplément correspondant. En Allemagne, ces espaces sont accessibles avec un billet de 1ʳᵉ classe.

[Aperçu détaillé des classes chez ÖBB](https://www.oebb.at/de/reiseplanung-services/im-zug/abteile-komfortklassen)

Pour les Railjets à destination de l’Italie, un supplément est requis à partir de la frontière italienne (voir [Trains vers l’Italie chez ÖBB](/operator/oebb#trains-vers-litalie "Trains vers l’Italie chez ÖBB")).

{{% /train-category %}}

{{% train-category
    id="ic"
    title="Intercity (IC)"
    type="highspeed"
    fip_accepted=true
    reservation="possible"
%}}

Les trains Intercity complètent le réseau ICE. Ils circulent à une vitesse inférieure à celle des ICE, relient de nombreuses villes et desservent aussi de nombreuses régions de vacances.

Certains [services Nightjet](#nj) utilisent des voitures Intercity (IC). Ces voitures peuvent être utilisées sans réservation. Le service IC est affiché dans les systèmes d’information en plus du service Nightjet.

{{% /train-category %}}

{{% train-category
    id="ece"
    title="Eurocity-Express (ECE)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Train express international entre Francfort et Milan ainsi qu’entre Munich et Zurich. Depuis décembre 2025, la catégorie est aussi utilisée pour d’autres liaisons entre la Suisse et l’Allemagne ainsi que sur de trains sur la route Hambourg – Copenhague.

{{< highlight important >}}
Les trains vers l’Italie sont soumis à supplément et réservation obligatoire à partir de la frontière italienne. Il est plus avantageux de voyager vers l’Italie avec un changement à Chiasso ([voir Arrivée Italie](/country/switzerland#italien "Arrivée Italie")). Le supplément peut être acheté au guichet DB ou SBB ou à bord.

**Supplément/Réservation Italie :**

- 1ʳᵉ classe : 13€
- 2ᵉ classe : 11€
  {{< /highlight >}}

#### Réservations

Réservation obligatoire pour les trajets transfrontaliers vers l’Italie et pendant la haute saison vers le Danemark.

{{% /train-category %}}

{{% train-category
    id="ec"
    title="Eurocity (EC)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Les trains Eurocity sont des trains internationaux reliant l’Allemagne à d’autres pays européens. Ils sont similaires aux Intercity, mais composés souvent de voitures de différentes compagnies, dont la Deutsche Bahn et des partenaires étrangers. Certains proposent des voitures-restaurants étrangères, par exemple sur les liaisons Berlin – Pologne.

#### Réservations

Réservation obligatoire pour les trajets transfrontaliers vers la Pologne.
Pour les trajets transfrontaliers en été vers la République tchèque, une obligation de réservation a existé par le passé. Cela peut changer chaque année. L’obligation de réservation est indiquée dans la [recherche d’itinéraire de la DB](https://www.bahn.de).

{{% /train-category %}}

{{% train-category
    id="nj"
    title="Nightjet (NJ) / EuroNight (EN)"
    type="sleeper"
    fip_accepted=true
    reservation="partially-required"
%}}

Trains de nuit de l’ÖBB en coopération avec la DB vers différents pays européens. Les trains proposent des voitures-lits, couchettes et places assises et sont exploités à l’étranger avec d’autres compagnies.

{{< highlight important >}}
Les trajets nationaux gratuits pour les employés de la Deutsche Bahn ne sont pas reconnus en Allemagne. Si une partie du trajet Nightjet est en Allemagne (départ, arrivée ou transit), les employés de la DB doivent acheter un billet au Tarif Global FIP pour tout le trajet. Pour les trajets hors d’Allemagne avec FIP Coupon, une réservation/supplément est nécessaire.
{{< /highlight >}}

**Tarif Global FIP :** oui \
_Astuce :_ Pour les trajets Allemagne - Italie, utiliser les trajets nationaux gratuits jusqu’à Salzbourg puis prendre le Nightjet pour éviter le Tarif Global FIP.

#### Réservations

Pour les Nightjet, des réservations/suppléments pour les voitures-lits et couchettes peuvent être réservés. Un FIP Coupon pour les pays/compagnies traversés est nécessaire. Sans FIP Coupon, un billet au Tarif Global FIP pour tout le trajet peut être acheté.

Certains services Nightjet sont assurés par des voitures [Intercity](#ic). Ces voitures peuvent être utilisées sans réservation. Le service IC est affiché dans les systèmes d’information, en plus du service Nightjet.

**Coût :** Selon le trajet, la fréquentation et la catégorie de voiture.

{{% /train-category %}}

{{% train-category
    id="ferry"
    title="Ferry Wangerooge – Harlesiel"
    type="ship"
    fip_accepted=true
    reservation="not-possible"
%}}

DB Fernverkehr exploite la liaison par ferry entre Wangerooge et Harlesiel en mer du Nord. Les billets FIP 50 et les Coupons FIP sont acceptés pour la traversée.

Seuls les billets du trafic longue distance sont valables, et non les billets du trafic local comme le _Deutschlandticket_. Cela ne doit pas être pris en compte lors de l’achat de billets FIP 50 pour ce trajet, car ils sont dans ce cas toujours émis comme billets longue distance. Plus d’informations dans la section [Distinction tarifaire entre trains longue distance et trains locaux](#distinction-tarifaire-entre-trains-longue-distance-et-trains-locaux).

{{% /train-category %}}

### Trafic local

Les trains du trafic local sont souvent exploités par d’autres opérateurs qui n’acceptent pas le FIP. Dans la [recherche d’itinéraire de la DB](https://www.bahn.de), tous les opérateurs sont indiqués. Seuls les trains avec _DB_ dans le nom de l’opérateur dans les _informations de trajet_ peuvent être utilisés avec FIP.

{{% highlight tip %}}
Une orientation est fournie par les [cartes d’aperçu](https://www.schienennahverkehr.de/veroeffentlichungen/spnv-karten/) indiquant quels opérateurs circulent sur quelles lignes. Les liaisons de la Deutsche Bahn sont en rouge et marquées _DB - DB Regio AG_.
{{% /highlight %}}

{{% train-category
    id="re"
    title="Regionalexpress (RE)"
    type="regional"
    fip_accepted=true
    reservation="partially-possible"
%}}

Les trains Regionalexpress relient des villes avec des arrêts dans les principales gares. Certains circulent aussi sur de longues distances.

{{< confusion germany >}}
Les trains de la catégorie `RE` sont souvent exploités par d’autres opérateurs.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="rb"
    title="Regionalbahn (RB)"
    type="regional"
    fip_accepted=true
    reservation="partially-possible"
%}}

Les trains Regionalbahn relient des villes avec des arrêts dans presque toutes les gares.

{{< confusion germany >}}
Les trains de la catégorie `RB` sont souvent exploités par d’autres opérateurs.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="s"
    title="S-Bahn (S)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Trains de proximité dans les grandes villes et régions métropolitaines avec arrêt à toutes les gares.

{{< confusion germany >}}
Les trains de la catégorie `S` sont souvent exploités par d’autres opérateurs.
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="mex"
    title="Metropolexpress (MEX)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Les trains régionaux relient Stuttgart et ses environs. Dans les environs, les trains `MEX` s'arrêtent dans de nombreuses gares, tandis que dans la zone desservie par le S-Bahn Stuttgart, ils ne s'arrêtent que dans quelques gares.

{{< highlight confusion >}}
Les trains de la catégorie `MEX` sont souvent exploités par d’autres opérateurs.
{{< /highlight >}}

{{% /train-category %}}

{{% train-category
    id="fex"
    title="Flughafenexpress (FEX)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Train express local entre Berlin Hauptbahnhof et l’aéroport Willy Brandt (BER).

{{% /train-category %}}

{{% train-category
    id="hbx"
    title="Harz-Berlin-Express (HBX)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Train d’excursion le week-end entre Berlin et Thale ou Goslar dans le Harz.

{{% /train-category %}}

{{% train-category
    id="bus"
    title="Bus"
    type="bus"
    fip_accepted=false
    reservation="not-possible"
%}}

Les réductions FIP ne sont pas valables dans les bus. Dans les bus de remplacement ferroviaire, les réductions FIP sont valables lorsqu’ils remplacent un train dans lequel le FIP aurait été valable.[^1]

{{% /train-category %}}

## Achat de billets et réservations

Les Billets FIP 50 sont considérés comme _Flexpreis_ et peuvent donc être annulés gratuitement jusqu’avant le 1er jour de validité du billet. Ensuite, des frais s’appliquent. Les réservations ne peuvent être annulées que de manière limitée peu après l’achat. Plus d’informations sur l’annulation sur le [site de la Deutsche Bahn](https://int.bahn.de/fr/informations-reservation/echange-remboursement).

### En ligne

{{% booking id="db-website" /%}}

{{% booking id="db-website-fip-international"
    subtitle="Billets FIP 50 nationaux et transfrontaliers pour tout le trajet (non valables dans le pays d’émission de la Carte FIP)."
/%}}

{{% booking id="sncf-connect"
    subtitle="Réservé aux agents de la SNCF et uniquement pour les liaisons TGV transfrontalières"
    reservations=false
    fip_75=nil
/%}}

### Par téléphone

{{% booking id="oebb-phone"
    subtitle="Incl. réservation Nightjet"
    classes.first="6,90 €"
    classes.second="5,50 €"
%}}
Les réservations pour les trajets intérieurs allemands coûtent 5,50 € (2e classe) ou 6,90 € (1re classe). Les connexions transfrontalières coûtent 3,50 €.
{{% highlight inofficial %}}
Actuellement, aucun Billet FIP 50 pour les trajets domestiques en Allemagne ne peut être vendu via la hotline ÖBB. Cependant, les réservations transfrontalières de Billets FIP 50 restent possibles (voir [Retours de la communauté Discord FIP sur la hotline ÖBB](https://discord.com/channels/1250522473188032512/1433782574806728804/1501610707274301501)).
{{% /highlight %}}
{{% /booking %}}

### En gare

{{% booking id="db-ticket-office"
    subtitle="Incl. réservation Nightjet"
%}}
La réservation de trains directs sans correspondance est moins chère via l’ÖBB.
{{% /booking %}}

{{% booking id="sbb-ticket-office"
    classes.first="6 CHF"
    classes.second="6 CHF"
/%}}

### À bord du train

Les billets FIP 50 ne peuvent pas être achetés à bord.

## Réductions

{{< children-discount >}}

| Âge                                      | Réduction                                |
| ---------------------------------------- | ---------------------------------------- |
| {{< icon "child_care" >}} 0–5 ans        | Gratuit                                  |
| {{< icon "child_care" >}} 6–14 ans       | Réduction de 50 %, si voyageant seul[^3] |
| {{< icon "person" >}} à partir de 15 ans | Tarif normal[^3]                         |

### Enfants voyageant gratuitement

Les enfants accompagnants âgés de 6 à 14 ans peuvent voyager gratuitement avec un titulaire FIP, à condition que

- le titulaire FIP ait au moins 15 ans et
- possède un billet valide (par exemple Billet FIP 50) ou un FIP Coupon.[^1]

Les enfants voyageant gratuitement n’ont pas besoin d’être apparentés à l’adulte accompagnant.

Dans les trains locaux, jusqu’à 3 enfants peuvent être emmenés et dans les trains longue distance jusqu’à 4 enfants. Pour les billets FIP 50 comprenant une section en longue distance, jusqu’à 4 enfants peuvent aussi être emmenés dans les trains locaux indiqués.

Contrairement aux tarifs publics, les enfants voyageant gratuitement n’ont explicitement pas besoin d’être inscrits sur le billet. Ils n’ont pas besoin d’un billet propre.

Les enfants non accompagnés par une personne de plus de 15 ans avec droit de voyage doivent acheter leur propre billet.

Les enfants de moins de 6 ans voyagent toujours gratuitement et n’ont pas besoin de billet.

## Conditions tarifaires spéciales

### Nordhessischer Verkehrsverbund (NVV)

Dans le Nordhessischer Verkehrsverbund (NVV), aucune réduction pour les employés de la DB n’est reconnue dans le trafic régional. Les réductions FIP ne sont donc pas valables.
Une [carte d’aperçu](https://www.nvv.de/fileadmin/nvv/data/2._Fahrtinfo/4._Liniennetz/Liniennetz_Nordhessen_Schematisch.pdf) des lignes régionales concernées est disponible.

### DB Regio Bayern

Les trains de DB Regio Bayern entre Nürnberg Hbf et Regensburg Hbf sont exploités au nom de l’opérateur ferroviaire agilis. Aucune réduction FIP n’est donc reconnue sur cette section. Sur les autres lignes de DB Regio Bayern, la FIP s’applique. [^2]

### Trajets dans les réseaux de transport

L’Allemagne est divisée en _Verkehrsverbünde_ (structure tarifaire combinée). Ce sont des sociétés publiques qui organisent le trafic local dans la région pour tous les opérateurs. Elles sont aussi responsables de la fixation des prix et tarifs des billets. Les trajets avec réductions FIP dans un seul réseau ne sont généralement pas autorisés. Un voyage doit toujours couvrir au moins deux réseaux, car dans ce cas les tarifs et billets des opérateurs peuvent être proposés. Il peut y avoir des exceptions à demander au réseau ou au guichet local. [^1]

Pour les billets FIP 50, la gare de départ et d’arrivée doivent être dans des réseaux différents. Cela vaut aussi pour les trajets avec FIP Coupon.

{{% highlight tip %}}
Un aperçu de tous les réseaux de transport est disponible sur [Wikipedia](https://en.wikipedia.org/wiki/List_of_German_transport_associations).

Pour s’orienter, il est aussi possible de vérifier dans DB Navigator ou sur le [site de la DB](https://bahn.de) si des billets de réseau sont vendus pour un trajet. Ceux-ci sont indiqués comme _Verbund-Angebote_, avec le logo et sous les offres du \[nom du réseau\].
{{% /highlight %}}

{{% expander "Exemple de réseaux de transport sur Bahn.de" info %}}

Dans l’exemple suivant, la connexion choisie se trouve dans le réseau de transport _VRS_ :

![Recherche de connexion VRS](search_vrs.webp)
![Sélection de billet VRS](ticket_vrs.fr.webp)

{{% /expander %}}

#### Tarifs inter-réseaux

Dans certains Länder, plusieurs réseaux de transport coopèrent afin de proposer conjointement des billets uniformes pour le trafic local. Les billets FIP 50 ne sont en règle générale pas émis dans le cadre de ces tarifs inter-réseaux. Les Länder suivants disposent de tarifs couvrant plusieurs réseaux de transport :

- **Baden-Württemberg** : _bwtarif_ [Ouvrir l’aperçu](https://assets.static-bahn.de/dam/jcr:45aead8a-90e4-4856-966f-1eaf38c04f0a/bwegt_Karte_bwtarif_07-01-2025_barrierefrei.2025-08-01-13-22-45.pdf)
- **Niedersachsen** : _Niedersachsen-Tarif_ [Ouvrir l’aperçu](https://www.niedersachsentarif.de/fahrkarten/niedersachsen-ticket/)
- **Nordrhein-Westfalen** : _NRW-Tarif_ [Ouvrir l’aperçu](https://infoportal.mobil.nrw/nrw-tarif/nrw-tarif-im-ueberblick.html)

### Distinction tarifaire entre trains longue distance et trains locaux

Avec les billets FIP 50, il est possible d’utiliser différents trains sur le même trajet. Il faut cependant faire attention aux catégories de trains, car la DB distingue les billets selon différentes catégories de trains (appelées _[classes de produit](https://de.wikipedia.org/wiki/Preissystem_der_Deutschen_Bahn#Produktklassen)_). Les billets (y compris les billets FIP 50) ne sont valables que dans la même classe de produit ou une classe inférieure. La classe de produit est indiquée sur le billet (par exemple _ICE Fahrkarte_ ou _IC/EC Fahrkarte_) et dépend de la catégorie de train la plus élevée sur le trajet réservé.

Les classes de produit sont les suivantes :

- Classe de produit ICE (anciennement classe de produit A) : \
  ICE, ICE Sprinter, TGV, RJ, RJX, ECE
- Classe de produit IC/EC (anciennement classe de produit B) : \
  IC, EC, D, EN, NJ
- Classe de produit C : \
  IRE, RE, FEX, MEX, RB, S

### DB Syltshuttle

La DB exploite le train auto Syltshuttle, qui circule entre Niebüll et Westerland (Sylt). Le voyage n’est possible qu’avec un véhicule (voiture, caravane, camping-car) et nécessite un [billet séparé](https://ticket.syltshuttle.de/). Les réductions FIP ne sont pas reconnues.

### Navigation et train de l’île Wangerooge

Les Coupons FIP sont valables sur la liaison par ferry entre Harlesiel et Wangerooge ainsi que sur le train de l’île de Wangerooge. Les billets FIP 50 ne sont pas disponibles.

### S-Bahn Mitteldeutschland (S5/X)

Dans le cadre d’un service d’essai sur la S-Bahn Mitteldeutschland du 14.06. au 12.12.2026, les réductions FIP sont également reconnues dans les trains exploités par « Die Länderbahn » sur la ligne S5 / S5X (Halle (Saale) – Leipzig – Zwickau).

### Regionalverkehre Start GmbH

Le 1er août 2026, Regionalverkehre Start GmbH a été intégrée à DB Regio AG. À compter de cette date, les remises FIP seront acceptées sur les services même si les véhicules arborent encore l'ancienne livrée.

### Services de remplacement ferroviaire

Dans les bus de remplacement ferroviaire, les réductions FIP sont valables lorsqu’ils remplacent un train dans lequel le FIP aurait été valable.[^1]

### Correspondances

#### HOTNAT

Si un train de correspondance est manqué dans les gares de Paris, Bruxelles, Cologne, Munich, Bâle ou Zurich, HOTNAT peut être utilisé.

Cet opérateur fait partie de HOTNAT (Hop on the Next Available Train). [Plus d’informations dans la FAQ.](/general/faq/#hotnat)

#### AJC

Cet opérateur fait partie de l’AJC (Agreement on Journey Continuation). [Plus d’informations dans la FAQ.](/general/faq/#ajc)

### Annulation

L’annulation est gratuite avant le premier jour de voyage. À partir du premier jour de voyage, des frais de 30,00 € s’appliquent.

## Accès aux salons

Les salons DB de certaines grandes gares ne sont pas accessibles avec les Coupons FIP ni les Billets FIP 50. Consultez la [page d’information des salons DB](https://www.bahn.de/service/zug/db-lounge).

## Recommandations

La Deutsche Bahn exploite une multitude de liaisons très variées. Par exemple, il est possible d’emprunter le Thüringer Bergbahn entre Obstfelderschmiede et Cursdorf. Les liaisons à travers la Forêt-Noire (Schwarzwaldbahn) ou la vallée du Rhin sur la rive gauche sont aussi très recommandées.

En longue distance, il est à noter qu’il y a normalement un restaurant à bord sur chaque liaison ´ICE´. Celui-ci ne propose pas de plats fraîchement cuisinés, mais l’offre est tout de même très variée. Le menu actuel peut être consulté [ici](https://db-bordgastronomie.de/digitalespeisekarte) ; tous les deux mois, de nouveaux plats et boissons de saison sont proposés. À bord des trains « ICE », il est également possible d'utiliser le [portail ICE](https://iceportal.de/uk-international-guests), qui affiche des informations sur le voyage et le menu en temps réel, et propose une multitude de films, de podcasts et de journaux.

## Sources

[^1]: [Rail Delivery Group](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782273-germany.html)

[^2]: [DB Mobidig : Où ma réduction de voyage est-elle valable](https://db-mobidig.deutschebahn.com/md-home/Navigation/Wo-gilt-meine-Fahrverguenstigung-9077792)

[^3]: [DB – Votre voyage avec des enfants](https://www.bahn.de/service/individuelle-reise/kinder)
