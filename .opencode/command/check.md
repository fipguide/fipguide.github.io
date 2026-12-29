---
description: Check a page for common mistakes
agent: plan
---

Check the page $ARGUMENTS for errors. List ALL errors you can find. Run the analysis step by step.
When a language is provided in this prompt, only check the specified language. Otherwise check all languages of the page.

Before checking pages, read the styleguide for each relevant language under `styleguides/` and the translation index in `styleguides/translation.yaml`.

Common errors are:

- Grammatical, typographical, or spelling errors
- Not following the common terms as defined in the language styleguide or translation index
- Content differs between the different languages. The content should always be the same.
- The page structure doesn't follow the archetype defined in `archetypes`
- Anchors of internal links are not matching the referenced and translated title
- Keywords are not translated as defined in `styleguides/translation.yaml`

DO NOT report correct information. In the error report, only show errors.
