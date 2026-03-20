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
    "src/assets": "assets",
    "src/_scripts": "scripts",
    "src/robots.txt": "robots.txt"
  });

  return { dir: { input: "src", includes: "_includes", output: "dist" } };
};
