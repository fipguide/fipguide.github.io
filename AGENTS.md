# FIP Guide Guidelines

## Content Guidelines

- Content MUST support all four languages (en, de, fr, nl)
- NEVER change the meaning of content when translating. Always translate as 1:1.
- ALWAYS align the content with the corresponding base (defined in `archetypes`)
- ALWAYS use exact translations for terminology and headlines from `styleguides/translation.yaml`
- ALWAYS create new content pages with `hugo new {base}/{name}` where base can be `country`, `operator` or `booking`.
- Follow language-specific terminology and writing rules in the relevant styleguide under `styleguides/`.

## CMS

- The CMS is [Sveltia CMS](https://github.com/sveltia/sveltia-cms), configured in `assets/admin/static/config.yml`.
- `public/admin/` (including `public/admin/config.yml`) is a gitignored build output generated from `assets/admin/` via `npm run build:admin`. ALWAYS edit the source files under `assets/admin/`, never the generated `public/admin/` files.

## Development Guidelines

### Build/Test Commands

- `hugo serve`: Start local development server
- `hugo --gc --minify`: Build for production
- `npx prettier --write .`: Format code
- `npx pagefind --site public`: Generate search index
- `prek run -a`: Run all prek checks

### Code Style & Conventions

- **HTML Templates**: Use Hugo / Go template syntax
- **JavaScript**: ES6 modules with relative imports (`./filename.js`).
- **CSS/SCSS**: Use SCSS with BEM-like naming, variables defined in `_variables.scss`
- **Markdown**:
  - Frontmatter in YAML format, use shortcodes for complex layouts
  - When using shortcodes, pass each parameter on a new line for better readability.
- **i18n**: Files in `i18n/` sorted alphabetically by key, support en/de/fr/nl languages

### File Structure

- Content in `content/` with multilingual structure (`index.en.md`, `index.de.md`, `index.fr.md`, `index.nl.md`)
- Layouts in `layouts/` following Hugo conventions:
  - Partials for reusable components in HTML files in `layouts/partials/`
  - Shortcodes for reusable components in Markdown files in `layouts/shortcodes/`
- Assets in `assets/` (processed) and `static/` (copied as-is)

## Quality Standards

- All commits MUST pass the prek hooks defined in `.prek-config.yaml`
- HTML templates must be valid Go template syntax
- Do NOT add any comments to the code
- NEVER create markdown files outside the content directory
