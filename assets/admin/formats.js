import CMS from "@sveltia/cms";
import * as Prettier from "prettier/standalone";
import * as markdownPlugin from "prettier/plugins/markdown";
import * as yamlPlugin from "prettier/plugins/yaml";

CMS.registerCustomFormat("frontmatter", "md", {
  toFile: async function (data, { serialize }) {
    var content = await serialize(data);
    var formatted = await Prettier.format(content, {
      parser: "markdown",
      plugins: [markdownPlugin, yamlPlugin],
    });
    return formatted.replace(/\n+$/, "") + "\n";
  },
});

CMS.registerCustomFormat("yaml", "yaml", {
  toFile: async function (data, { serialize }) {
    var content = await serialize(data);
    var formatted = await Prettier.format(content, {
      parser: "yaml",
      plugins: [yamlPlugin],
    });
    return formatted.replace(/\n+$/, "") + "\n";
  },
});
