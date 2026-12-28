# Contributing

Thanks for your interest in the FIP Guide. Contributions are always welcome!

This guide is intended for developers.
If you just want to contribute content, you can find more information in the [Wiki](/../../wiki).

We are committed to fostering a welcoming, respectful, and harassment-free
environment. Be kind!
If you have questions, ideas or want to report a bug, feel free to
[open an issue](/../../issues). Or go ahead and
[open a pull request](/../../pulls) to contribute code.

## Getting Started

### Prerequisites

The project uses Hugo as framework for the website. Therefore, Hugo must first be installed.
You can find the instructions in the official [Hugo documentation](https://gohugo.io/installation/).

Validate the installation by running `hugo version` in the command line.

In addition, we use some node packages, for example pagefind for the search. To install the packages,
install the node package manager `npm` on your machine. Instructions are available in the [official documentation](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).

Validate the installation by running `npm --version` in the command line.

### Start the development server

First of all, we have to the install the node packages by running:

```zsh
npm i
```

The CMS admin interface (`/admin`) is bundled separately with Vite and is not rebuilt automatically by Hugo. Run the following command whenever you change files in `assets/admin/` (or after installing/updating packages) to (re)generate it:

```zsh
npm run build:admin
```

To include the country outlines on border-point maps, fetch and generate them before starting Hugo. The command reads `params.openstreetmap_relation` from the country pages and reuses cached outlines on subsequent runs:

```zsh
npm run build:border-points
```

Then, we can start the integrated hugo server with:

```zsh
hugo server
```

Check the output and follow the link to see a local preview of the changes.

To initialize the search index, run the following command in a separate terminal window:

```zsh
npx -y pagefind --site public
```

### Run pre-commit hooks

We use the [prek framework](https://prek.dev/) to run some checks to ensure a consistent code quality.

First of all, install the package manager uv: [Installing uv](https://docs.astral.sh/uv/getting-started/installation/).

Then, install the `prek` tool:

```zsh
uv tool install prek --force-reinstall
```

Now, enable `prek` to run the check every time you want to commit changes:

```zsh
prek install
```

## Content Contributions

### Use the CMS for local changes

If you have built the admin interface before using `npm run build:admin` and started the development server with `hugo server`, you can access the CMS at `http://localhost:1313/admin`. On the login screen select "Work with Local Repository" and then select the root of the repository on your disk. Changes are then written back to your local repository. Once you have finished editing, you can commit and push the changes manually using Git.

> [!NOTE]
> The CMS for local changes does not work with Firefox or Safari, so use a Chromium based browser instead.

### Add new pages

To add a new country:

```zsh
hugo new country/${COUNTRY} # Replace ${COUNTRY} with the English country name in lowercase
```

To add a new operator:

```zsh
hugo new operator/${OPERATOR} # Replace ${OPERATOR} with the English operator name in lowercase
```

To add a new booking platform:

```zsh
hugo new booking/${PLATFORM} # Replace ${PLATFORM} with the name of the booking platform
```

### Translations

Translations are primarily created with AI. We rely on native speakers to review the content in their languages and revise sentences that are linguistically incorrect or unnatural, while preserving the original meaning.

### Use AI for translation and quality checks

We provide commands to automatically translate and check pages. To define the commands, we use the [OpenCode AI framework](https://opencode.ai/). It's open source and can be used with different providers, models (OpenAI, GitHub Copilot, Anthropic), and [IDEs](https://opencode.ai/docs/ide/#installation).

#### Installation

1. Install OpenCode: https://opencode.ai/docs#install.
2. Run `opencode auth login` in a terminal, select the provider and log in.
3. Open the OpenCode CLI with `opencode` in a terminal.
4. Run `/models` to select the model you want to use.

Inside the OpenCode Terminal, you can ask any question, similarly to GitHub Copilot or Claude Chat. In addition, we provide helpful commands:

- `/translate {page}`: Update the translations and add missing translations of the page. `{page}` can be the name of an operator, a country, a booking plattform, or a path to a file.
- `/check {page}`: Check the page for common mistakes and report them. `{page}` can be the name of an operator, a country, a booking plattform, or a path to a file.

That's the recommended way. However, you can still use other frontend ends like GitHub Copilot Chat and Claude Code. We provide an [`AGENTS.md`](https://agents.md/) file for these providers in the repository, but the custom commands are not available without OpenCode.

## Technical Contributions

### Coding guidelines

- Use the [BEM methodology](https://getbem.com/) for CSS class names.
- Organize reusable UI components according to Atomic Design, and use BEM for their class names.

### Route planner and Transitous mappings

The route planner in `assets/js/routePlanner.js` uses Transitous to geocode places and request itineraries. Each returned transit leg is matched against the mapping data loaded from `/{language}/transitous-mapping.json`. Hugo generates this JSON from `transitous.yaml` page resources:

- `content/operator/<operator>/transitous.yaml` contains rules for an operator.
- `content/country/<country>/transitous.yaml` identifies operators that do not accept FIP in that country. A matching country rule is treated as not accepting FIP and links to that country page.

An operator rule has a JavaScript expression in `query` and may include fields such as:

```yaml
- query: >-
    agencyName == "DB Fernverkehr AG" &&
    displayName.startsWith("ICE") &&
    ((fromCountry == "DE" && toCountry == "FR") ||
    (fromCountry == "FR" && toCountry == "DE"))
  category: ice
  fip_accepted: true
  reservation_required: true
  priority: 10
  border_point: "Kehl (Gr)"
  message:
    en: "Reservation required for cross-border journeys to France."
    de: "Reservierungspflicht bei grenzüberschreitenden Fahrten nach Frankreich."
    fr: "Réservation obligatoire pour les trajets transfrontaliers vers la France."
```

`query` is evaluated as JavaScript against fields from the Transitous leg. Available names include `agencyId`, `agencyName`, `routeShortName`, `displayName`, `mode`, `routeId`, `tripShortName`, `fromStopId`, `toStopId`, `fromName`, `toName`, `fromCountry`, `toCountry`, and `startTime`. The country fields are ISO country codes resolved from the leg’s stops. Use the planner’s debug dialog to inspect the matched leg fields and query when adding or troubleshooting a rule.

All operator and country rules are sorted by descending `priority` (default `0`); the first matching rule wins. Give narrow exceptions a higher priority than general rules, and keep a general fallback after them. Rules with the same priority can be ambiguous, so prefer distinct priorities when they overlap.

For operator rules:

- `category` links to the matching train-category section on the operator page.
- `fip_accepted` can be `true`, `false`, or `"partially"`; omit it when the rule should inherit the category’s FIP status.
- `reservation_required` can be `true`, `false`, or `"partially"`. A value provided here takes precedence over Transitous’ reservation data, including an explicit `false`. If omitted, `COMPULSORY` from the API shows the reservation-required badge and `NONE` does not.
- `message` is optional localized content (`en`, `de`, and `fr`) shown with the leg. `border_point` adds a border-point label, and `disable_border_warning` suppresses the automatic international-journey warning.

Use the API values and the actual leg endpoints when writing rules: an operator or train name alone may match multiple services with different FIP or reservation conditions. Transitous data can be incomplete, so retain explicit mapping rules where the guide has more specific or current information.
