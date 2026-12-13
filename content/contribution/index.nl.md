---
title: Bijdragen
type: general/generalinformation
---

_FIP Guide_ is een open-source- en communityproject. Als je informatie wilt bijwerken of toevoegen, kun je dat zelf doen. Om de juistheid van de informatie te waarborgen, controleert het FIP Guide-team alle wijzigingen voordat ze worden gepubliceerd.

Pagina’s kunnen rechtstreeks in FIP Guide worden aangepast via het [Content Management System (CMS)](https://www.fipguide.org/admin). Meer informatie vind je in het onderdeel [Rechtstreeks bewerken](#rechtstreeks-bewerken). Als je technische kennis hebt, kun je wijzigingen ook rechtstreeks via GitHub aanbrengen. Meer informatie vind je onder [Bijdragen via GitHub](#bijdragen-via-github).

## Rechtstreeks bewerken

Je kunt de inhoud van pagina’s rechtstreeks bewerken via het Content Management System (CMS), beschikbaar op [fipguide.org/admin](https://www.fipguide.org/admin).

Houd bij het bewerken rekening met het volgende:

### Inloggen

{{% float-image
    src="login.webp"
    alt="Inloggen bij het FIP Guide-CMS"
    width="40%"
    position="left"
%}}
Om in te loggen bij het FIP Guide-CMS heb je een gratis [GitHub](https://github.com/)-account nodig. GitHub is eigendom van Microsoft en is een platform voor samenwerking aan opensourceprojecten. Je kunt eenvoudig een account aanmaken op de [GitHub-website](https://github.com/).

Je kunt met dit account inloggen bij het CMS. Tijdens het inloggen moet je het gebruik bevestigen met ‘Authorize fipguide’.
{{% /float-image %}}

{{% highlight important %}}
{{% float-image
    src="fork-repository.webp"
    alt="Een fork maken van de repository in het FIP Guide-CMS"
    width="40%"
    position="right"
%}}
Wanneer je voor het eerst inlogt, wordt gevraagd of er een zogenoemde _fork_ moet worden gemaakt. Daarmee wordt automatisch een eigen kopie van de website aangemaakt. Dit is nodig om wijzigingen in het CMS te kunnen opslaan. Bevestig dit met de knop ‘Fork’.
{{% /float-image %}}
{{% /highlight %}}

### Pagina’s openen

Op de [startpagina](https://www.fipguide.org/admin) van het FIP Guide-CMS kun je in het linkermenu een paginacategorie kiezen. Vervolgens kun je in het midden de gewenste pagina openen of een nieuwe pagina maken.

![Startpagina van het FIP Guide-CMS](startpage.webp)

Je kunt de pagina ook openen via FIP Guide en vervolgens in het menu de optie ‘Pagina bewerken’ kiezen om deze in het CMS aan te passen.

{{% columns %}}
{{% column width="60.5%" %}}
![Pagina bewerken via het desktopmenu](edit-button-desktop.en.webp)
{{% /column %}}

{{% column width="39.5%" %}}
![Pagina bewerken via het mobiele menu](edit-button-mobile.en.webp)
{{% /column %}}
{{% /columns %}}

### Pagina bewerken

In de bewerkingsweergave kun je de betreffende pagina aanpassen. FIP Guide is beschikbaar in verschillende talen. Je kunt de taal wijzigen via de taalselectie.

![Taal selecteren in het FIP Guide-CMS](language.webp)

{{% float-image
    src="show-second-pane.webp"
    alt="De parallelle weergave met meerdere talen uitschakelen"
    width="30%"
    position="right"
%}}
Standaard worden twee talen naast elkaar weergegeven. Als je je op één taal wilt concentreren, kun je de parallelle weergave via het algemene menu uitschakelen.

De primaire taal is Engels. Sommige informatie kan alleen op de Engelse pagina worden aangepast, maar wordt daarna automatisch overgenomen in alle talen.
{{% /float-image %}}

{{% highlight tip %}}
Je kunt desgewenst zelf alle talen van een pagina bijwerken, maar dat is niet noodzakelijk. Je kunt informatie ook maar in één taal aanpassen. Het FIP Guide-team controleert de wijzigingen en werkt daarna de informatie in alle talen bij.
{{% /highlight %}}

### Wijzigingen opslaan en publiceren

{{% float-image
    src="send-for-review.webp"
    alt="Wijzigingen opslaan in het FIP Guide-CMS"
    width="50%"
    position="right"
%}}
Als je je werk wilt onderbreken en opslaan, kun je de knop _Save_ (rechtsboven) gebruiken. De wijzigingen worden dan op de server opgeslagen, zodat je er later aan verder kunt werken. Ze zijn dan nog niet gepubliceerd. Na het klikken op _Save_ wordt gevraagd of je wijzigingen klaar zijn voor beoordeling. Pas wanneer de status is gewijzigd in _In Review_, zijn de wijzigingen zichtbaar voor het FIP Guide-team.

Je kunt de pagina blijven bewerken terwijl deze de status _Review_ heeft. Je kunt de status ook later weer wijzigen, zolang de wijzigingen nog niet definitief zijn gepubliceerd. Zie ook [Verder werken](#verder-werken--overzicht-van-wijzigingen).
{{% /float-image %}}

Elke wijziging met de status _Review_ is zichtbaar op GitHub: [wijzigingen van FIP Guide op GitHub (pull requests)](https://github.com/fipguide/fipguide.github.io/pulls). Je wijziging is daar ook zichtbaar en anderen kunnen er opmerkingen bij plaatsen. Het FIP Guide-team beoordeelt de wijzigingen en stelt zo nodig vragen via de opmerkingen. Je ontvangt ook per e-mail bericht over alle wijzigingen.

### Verder werken / overzicht van wijzigingen

![Workflow van het FIP Guide-CMS](workflow.webp)

Als je je werk aan een pagina hebt opgeslagen en ermee verder wilt gaan, of de status van al je wijzigingen wilt bekijken, kun je daarvoor het menu-item _Workflow_ gebruiken.

- **Draft:** Wijzigingen waaraan nog wordt gewerkt en die nog niet klaar zijn voor beoordeling.
- **Review:** Wijzigingen die door het FIP Guide-team worden beoordeeld.

Zodra alle opmerkingen zijn afgehandeld, publiceert het FIP Guide-team de wijzigingen. Na publicatie verdwijnt de wijziging uit de workflowweergave.

## Vertalingen

Vertalingen worden voornamelijk met behulp van AI gemaakt. We vragen mensen die de betreffende taal als moedertaal spreken om de inhoud te controleren en zinnen die taalkundig niet helemaal correct of onnatuurlijk zijn te verbeteren, zonder de oorspronkelijke betekenis te veranderen.

Voor elke taal onderhouden we een eigen styleguide. Je kunt de styleguides in het CMS bijwerken en vertalingen van vaktermen toevoegen aan de vertaalindex.

## Bijdragen via GitHub

FIP Guide gebruikt de statische websitegenerator [_Hugo_](https://gohugo.io/) om de website te maken. Je kunt de website rechtstreeks in [GitHub](https://github.com/fipguide/fipguide.github.io/) bewerken via de web-IDE of je lokale ontwikkelomgeving. Meer informatie en hulp vind je in de [GitHub-wiki](https://github.com/fipguide/fipguide.github.io/wiki) en de [bijdragegids](https://github.com/fipguide/fipguide.github.io/blob/main/CONTRIBUTING.md).

## Ondersteuning

Heb je hulp nodig bij het bewerken? Neem dan gerust contact met ons op via e-mail of via de FIP Guide-community. Meer informatie vind je op de [contactpagina](/contact).
