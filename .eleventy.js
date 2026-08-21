const fs = require("node:fs");
const path = require("node:path");

function linkDir(src, dest) {
  if (!fs.existsSync(src)) {
    return;
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      linkDir(srcPath, destPath);
    } else {
      try {
        if (fs.existsSync(destPath)) {
          fs.unlinkSync(destPath);
        }
        fs.linkSync(srcPath, destPath);
      } catch {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addShortcode("resourceLink", (url, linkText, favPath = "") => {
    let imgPath = "";
    if (url.endsWith(".zip")) {
      const dir = url.substring(0, url.lastIndexOf("/"));
      imgPath = favPath ? `${dir}${favPath}` : `${dir}/favicon.ico`;
    } else {
      if (favPath.startsWith("/")) {
        imgPath = `/assets/icons${favPath}`;
      } else {
        const base = url.startsWith("http") ? new URL(url).origin : url;
        imgPath = `${base}/${favPath || "favicon.ico"}`;
      }
    }

    return `<li class="list-group-item">
    <a href="${url}" rel="noopener noreferrer" class="text-decoration-none">
      <img src="${imgPath}" class="favicon me-2" alt="${linkText}"> ${linkText}
    </a>
  </li>`;
  });

  eleventyConfig.setServerPassthroughCopyBehavior("passthrough");
  eleventyConfig.addPassthroughCopy({
    "src/_scripts": "scripts",
    "src/robots.txt": "robots.txt"
  });

  eleventyConfig.on("eleventy.after", ({ dir, results }) => {
    let outputDir = dir?.output;
    if (results && results.length > 0) {
      const match = results[0].outputPath.match(/^\.\/([^/]+)/);
      if (match) {
        outputDir = match[1];
      }
    }
    linkDir("src/assets", path.join(outputDir || "dist", "assets"));
  });

  return { dir: { input: "src", includes: "_includes", output: "dist" } };
};
