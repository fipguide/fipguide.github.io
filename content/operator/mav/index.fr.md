---
title: MÁV-START
shortName: MÁV
country:
  - hungary
content_images:
  - image.webp
updates:
  - message: "Précision : les Coupons FIP et Billets FIP 50 donnent accès au salon Premium de Budapest-Keleti uniquement avec une réservation admissible en voiture-lits."
    date: 2026-12-01
  - message: "Ajout des âges limites et des règles pour les enfants."
    date: 2026-09-19
  - message: "Ajout de MÁV."
    date: 2026-07-29
---

MÁV (Magyar Államvasutak, Chemins de fer d'État hongrois) est la principale compagnie ferroviaire en [Hongrie](/country/hungary) et exploite la majorité du trafic longue distance et régional.

Un aperçu du trafic offert est fourni par la [carte du réseau de routes de la Hongrie](https://www.mavcsoport.hu/sites/default/files/upload/page/trkp_mav_palyahalozat_2023_a0_1211_web.pdf) ainsi que par la [carte des lignes de MÁV](https://www.mavcsoport.hu/sites/default/files/res/vasuthalozat_trkp_hu_2022_a3_0701_web.pdf).

## Résumé

- Les Coupons FIP et les Billets FIP 50 sont acceptés à MÁV.
- FIP n'est pas valable sur les bus MÁV, sauf en service de substitution ferroviaire.
- La réservation des billets FIP 50 et des réservations est possible en ligne, au guichet et à la machine.

## Validité des Billets FIP

{{< fip-validity type="fip-coupon" status="valid" >}}

{{< fip-validity type="fip-reduced-ticket" status="valid" subtitle="Billet FIP 50" >}}

Les Coupons FIP et les Billets FIP 50 sont valables sur les connexions MÁV. Pour les voyages transfrontaliers, soit un billet FIP 50 continu, soit des Coupons FIP des deux pays doivent être disponibles.

## Catégories de trains et réservations

### Trafic longue distance

{{% train-category
    id="rj"
    title="Railjet (RJ) / Railjet Xpress (RJX)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Trains internationaux longue distance en coopération avec ÖBB et d'autres chemins de fer partenaires, par exemple sur l'axe Vienne – Budapest et Prague – Bratislava – Budapest. La classe Économique (2e classe), la Première Classe (1ère classe) et la Classe Affaires sont disponibles. Une [voiture restaurant d'ÖBB](https://www.oebb.at/de/reiseplanung-services/im-zug/bordservice) ou [voiture restaurant de ČD](https://www.cd.cz/en/dalsi-sluzby/jidelni-vozy-a-obcerstveni-ve-vlaku/-27986/) est transportée.

La classe affaires n'est pas disponible pour les vols intérieurs en Hongrie. Pour les vols internationaux, elle peut être réservée avec un coupon FIP 1re classe ou un billet FIP 50 ; un supplément de 22 € est appliqué.

{{< confusion hungary >}}
`RJ` peut aussi signifier RegioJet. Les billets FIP pour MÁV ne sont pas valables sur les trains RegioJet.
{{< /confusion >}}

#### Réservations

Les réservations de places sont obligatoires pour le trafic intérieur, facultatives pour le trafic international.

{{% /train-category %}}

{{% train-category
    id="ic"
    title="InterCity (IC)"
    type="highspeed"
    fip_accepted=true
    reservation="required"
%}}

Trains rapides nationaux avec voitures de voyageurs de 2e classe, certaines aussi avec voitures de 1ère classe et classe premium 1+. Occasionnellement, des [voitures restaurant](https://www.mavcsoport.hu/en/mav-szemelyszallitas/domestic-travels/utasellato-dining-cars) et/ou des [voitures bistro](https://www.mavcsoport.hu/en/mav-szemelyszallitas/domestic-travels/utasellato-bistro-cars) sont transportées.

{{< confusion hungary >}}
Les trains `IC` en Hongrie sont parfois aussi exploités par [GySEV](/operator/gysev#ic).
{{< /confusion >}}

Il y a parfois jusqu'à trois catégories de voitures :

- **2e Classe** : Catégorie standard sur la plupart des connexions nationales, utilisable avec autorisation FIP pour la 2e classe.
- **1ère Classe** : Catégorie premium sur certaines connexions, utilisable avec autorisation FIP pour la 1ère classe.
- **Classe Premium (1+)** : Catégorie premium sur les routes InterCity les plus importantes, offrant une norme supérieure à la 1ère classe. Un supplément s'applique à l'utilisation.[^1] [Des informations supplémentaires sur la classe premium peuvent être trouvées sur le site Web de MÁV.](https://www.mavcsoport.hu/mav-szemelyszallitas/szolgaltatasok/premium-osztaly)

#### Réservations

Une réservation est obligatoire.

Certains trains IC sont des trains hybrides composés d’une partie IC soumise à réservation et d’une partie trafic régional (généralement de catégorie `Sz`) sans obligation de réservation. Le calculateur d’itinéraire affiche donc souvent deux liaisons avec des horaires identiques mais des prix différents : la variante IC (avec réservation de place incluse) et la variante sans réservation. Il faut veiller à monter dans la bonne partie du train. Le personnel du train réagit parfois négativement envers les voyageurs se trouvant dans la mauvaise voiture. Ces particularités figurent également dans les [horaires PDF de MÁV](https://www.mavcsoport.hu/mav-szemelyszallitas/belfoldi-utazas/2025-2026-evi-belfoldi-vasuti-menetrend).

{{% /train-category %}}

{{% train-category
    id="ec"
    title="EuroCity (EC)"
    type="highspeed"
    fip_accepted=true
    reservation="partially-required"
%}}

Les trains EuroCity sont des trains rapides internationaux sur les routes entre Budapest et Bratislava, Prague, Berlin ou Varsovie. La plupart des trains sont composés de voitures des Chemins de fer tchèques, tandis que le train vers/de Berlin est formé de voitures hongroises et le train vers/de Varsovie de voitures polonaises.
Parfois, une [voiture restaurant](https://www.mavcsoport.hu/en/mav-szemelyszallitas/domestic-travels/utasellato-dining-cars) est transportée.

#### Réservations

Les réservations de places sont obligatoires pour le trafic intérieur, facultatives pour le trafic international.

{{% /train-category %}}

{{% train-category
    id="en"
    title="EuroNight (EN)"
    type="sleeper"
    fip_accepted=true
    reservation="required"
    additional_information_url="https://www.mavcsoport.hu/en/mav-szemelyszallitas/international-travels/travel-night-trains"
%}}

Trains de nuit en coopération avec les chemins de fer partenaires, qui commencent/se terminent soit à Budapest, soit passent par la capitale (par exemple le `EN` entre Vienne et Bucarest). Les trains se composent généralement de voitures-lits, couchettes et sièges. Occasionnellement, des voitures restaurant/bistro sont transportées.

#### Réservations

Les réservations sont obligatoires.

{{% /train-category %}}

{{% train-category
    id="ir"
    title="InterRegio (IR)"
    type="highspeed"
    fip_accepted=true
    reservation="not-possible"
%}}

Les connexions InterRegio sont des trains rapides dans le trafic intérieur et forment le programme de base en dehors des corridors internationaux. Généralement, seule la 2e classe est proposée.

{{% /train-category %}}

{{% train-category
    id="ex"
    title="Expresszug (EX)"
    type="highspeed"
    fip_accepted=true
    reservation="required"
%}}

Trains express qui ne circulent généralement que les week-ends et pendant les vacances. Divers types de voitures sont utilisés et la plupart des trains ont 2e et 1ère classe.

Dans les systèmes d'information de connexion en dehors de MÁV, les trains peuvent être répertoriés avec une catégorie de train différente.

#### Réservations

Une réservation est obligatoire.

{{% /train-category %}}

{{% train-category
    id="gy"
    title="Györsvonat (GY)"
    type="highspeed"
    fip_accepted=true
    reservation="not-possible"
%}}

Les trains rapides utilisés sur de nombreuses lignes principales – principalement où aucun train InterCity n'opère. Les trains s'arrêtent dans les villes de taille moyenne et plus grande.
Généralement, des voitures compartiment plus anciennes, mais modernisées, sont utilisées.

Dans les systèmes d'information de connexion en dehors de MÁV, les trains peuvent être répertoriés comme `IC`.

{{% /train-category %}}

### Trafic régional

{{% train-category
    id="sz"
    title="Személyvonat (SZ)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Trains régionaux classiques qui s'arrêtent à toutes les gares intermédiaires.

Certaines voitures `Sz` font partie de trains hybrides circulant avec une partie IC soumise à réservation. Aucune réservation n’est obligatoire dans la partie `Sz`. Le calculateur d’itinéraire affiche donc souvent deux liaisons avec des horaires identiques mais des prix différents : la variante IC (avec réservation de place incluse) et la variante sans réservation. Il faut veiller à monter dans la bonne partie du train. Le personnel du train réagit parfois négativement envers les voyageurs se trouvant dans la mauvaise voiture. De plus amples informations figurent dans la section [InterCity](#ic).

{{< confusion hungary >}}
Les trains `SZ` en Hongrie sont parfois aussi exploités par [GySEV](/operator/gysev#sz).
{{< /confusion >}}

{{% /train-category %}}

{{% train-category
    id="sebesvonat"
    title="Sebesvonat (S)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Trains rapides qui desservent à la fois le trafic régional et longue distance. Ils s'arrêtent donc dans certains tronçons de ligne presque partout, tandis que par exemple près de Budapest, ils ne s' arrêtent qu'aux gares les plus importantes.

Les trains du S-Bahn dans la région de Budapest sont également abrégés en `S`, bien que ceux-ci soient toujours suivis d'un numéro de ligne.

{{% /train-category %}}

{{% train-category
    id="er"
    title="EuRegio (ER)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Trains régionaux sur la ligne Győr – Hegyeshalom – Bruck an der Leitha (– Vienne).

{{% /train-category %}}

{{% train-category
    id="bhev"
    title="Budapesti Helyiérdekű Vasút (BHÉV)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Les lignes BHÉV ou courtes lignes HÉV relient Budapest avec les banlieues de la région environnante. Ils sont identifiés par la lettre H suivie du numéro de ligne (H5 – H9).

{{% /train-category %}}

### S-Bahn de Budapest

{{% train-category
    id="s"
    title="Személyvonat (S)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Les trains S font partie du S-Bahn de Budapest et sont les trains les plus lents. Ils sont identifiés par la lettre S suivie du numéro de ligne.

Les trains express _Sebesvonat_ de MÁV sont également abrégés en `S`, mais ceux-ci ne sont pas suivis d'un numéro de ligne.

{{% /train-category %}}

{{% train-category
    id="g"
    title="Gyorsított személy (G)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Les trains G font partie du S-Bahn de Budapest et sont des trains accélérés, c'est-à-dire qu'ils ne s'arrêtent pas à toutes les gares. Ils sont identifiés par la lettre G suivie du numéro de ligne.

{{% /train-category %}}

{{% train-category
    id="z"
    title="Zónázó személy (Z)"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
%}}

Les trains Z font partie du S-Bahn de Budapest et sont des trains de zone, c'est-à-dire qu'ils ne s'arrêtent qu'aux gares les plus importantes de la zone urbaine de Budapest, puis aux gares de banlieue principales sélectionnées. Ils sont identifiés par la lettre Z suivie du numéro de ligne.

{{% /train-category %}}

### Autre

{{% train-category
    id="tramtrain"
    title="TramTrain Szeged – Hódmezővásárhely"
    type="tram"
    fip_accepted=true
    reservation="not-possible"
    additional_information_url="https://www.stadlerrail.com/de/loesungen/referenzen/citylink-mav"
%}}

Le TramTrain entre Szeged et Hódmezővásárhely peut être utilisé avec FIP.[^1] Des véhicules modernes Stadler Citylink sont utilisés.

{{% /train-category %}}

{{% train-category
    id="balatonfenyves"
    title="Chemin de fer à voie étroite de Balatonfenyves"
    type="regional"
    fip_accepted=true
    reservation="not-possible"
    additional_information_url="https://www.mavcsoport.hu/mav-szemelyszallitas/szolgaltatasok/balatonfenyvesi-kisvasut"
%}}

Le chemin de fer à voie étroite de Balatonfenyves à Somogyszentpál et Csisztafürdő sur la rive sud du Lac Balaton est le dernier chemin de fer à voie étroite exploité par MÁV. Il peut être utilisé avec FIP.[^1]

{{% /train-category %}}

{{% train-category
    id="bus"
    title="Bus"
    type="bus"
    fip_accepted=false
    reservation="not-possible"
%}}

Les billets FIP ne sont pas valables sur les bus MÁV. Sur les bus en service de substitution ferroviaire, les avantages FIP s'appliquent s'ils remplacent un train sur lequel FIP aurait été valable.[^1]

{{% /train-category %}}

## Achat de billets et réservations

### En ligne

{{% booking id="mav-website" /%}}

### En gare

{{% booking id="mav-ticket-office" /%}}

{{% booking id="mav-ticket-machine" /%}}

### À bord du train

Lors de l'achat de billets à tarif réduit FIP ou lors d'un changement de classe de la 2e à la 1ère classe dans le train, un supplément s'applique.[^1]

## Réductions

{{< children-discount >}}

| Âge                                      | Réduction             |
| ---------------------------------------- | --------------------- |
| {{< icon "child_care" >}} 0–13 ans       | Gratuit[^2]           |
| {{< icon "child_hat" >}} 14–25 ans       | Réduction de 50 %[^2] |
| {{< icon "person" >}} à partir de 26 ans | Tarif normal[^2]      |

### Accompagnement des enfants lors de voyages internationaux

Pour les voyages internationaux, les enfants de moins de 10 ans ne peuvent pas voyager sans être accompagnés d'un adulte. Les enfants à partir de 10 ans doivent porter un [formulaire de consentement parental](https://www.raildeliverygroup.com/files/Publications/services/rst/RST_FIP_MAV_Parental_Consent_form_v2.pdf) signé. MÁV ne assume pas la responsabilité des enfants non accompagnés. Les parents sont responsables de tous les dommages causés par l'enfant. Si un enfant est trouvé voyageant sans accompagnement et sans formulaire de consentement parental, les autorités seront notifiées.[^1]

## Conditions tarifaires spéciales

### 1re et 1+ Classe

Depuis la réforme tarifaire de 2024, la 1re classe en Hongrie est uniquement disponible sur les trains où la réservation est obligatoire. Le surclassement de la 2e à la 1re classe coûte 1.000 HUF.

Une réservation de siège coûte 990 HUF en 2e classe et 1.990 HUF en 1re classe, sauf si vous possédez une carte FIP pour la 1re classe. Dans ce cas, la réservation en 1re classe coûte 990 HUF.

Les réservations pour la 1+ classe coûtent 3.990 HUF et peuvent être effectuées que vous possédiez une carte FIP de 2e ou de 1re classe. La réservation inclut déjà le supplément de classe ; elle peut donc être achetée avec un coupon FIP de 2e classe ou un billet FIP 50.

### Pas d'exigence de réservation entre Budapest-Keleti et Budapest-Kelenföld

Sur les trains RJ, RJX, IC, EC et EX, une réservation est généralement obligatoire pour le trafic intérieur. La relation Budapest-Keleti – Budapest-Kelenföld est exemptée de cette règle. Les réglementations pour le train respectif doivent être vérifiées dans l'information de connexion de MÁV avant de voyager.

### Possibilité d'interrompre le trajet

Une interruption du trajet est possible chez MÁV sans formalités supplémentaires.[^1]

### Service de substitution ferroviaire

Sur les bus en service de substitution ferroviaire, les avantages FIP s'appliquent s'ils remplacent un train sur lequel FIP aurait été valable.[^1]

## Accès aux salons

Le Premium Lounge de la gare de Budapest-Keleti est accessible avec des Coupons FIP ou des Billets FIP 50 uniquement s’ils sont accompagnés d’une réservation admissible en voiture-lits (Single, Double ou Triple). L’accès est possible pendant deux heures avant le départ ou après l’arrivée. Consultez la [page d’information officielle du salon](https://www.mavcsoport.hu/en/mav-szemelyszallitas/domestic-travels/premium-lounge).

## Recommandations

{{% highlight tip %}}
Pour les voyages longue distance, une réservation anticipée des réservations vaut la peine, en particulier sur les axes internationaux vers Vienne, Bratislava (et plus loin vers Prague) et la Roumanie. Pour les excursions régionales dans l'ouest de la Hongrie, une combinaison de connexions MÁV et GySEV est la solution la plus flexible. Le matériel roulant de MÁV est très différent. Les deux voitures de voyageurs modernes sont utilisées dans le trafic longue distance et les trains Stadler sur les connexions régionales, ainsi que le matériel roulant assez ancien sans climatisation, mais avec fenêtres ouvrables. Les trains longue distance avec voitures restaurant sont particulièrement recommandés, car la cuisine fraîche est parfois faite ici et le menu offre une grande sélection.
{{% /highlight %}}

## Sources

[^1]: [Rail Delivery Group – Hungary](https://www.raildeliverygroup.com/rst/europe-and-fip/countries/469782275-hungary.html)

[^2]: [MÁV Domestic Travel - Prices and discounts](https://www.mavcsoport.hu/en/mav-szemelyszallitas/domestic-travels/faq-domestic-travel)
