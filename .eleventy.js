module.exports = function (eleventyConfig) {
  eleventyConfig.addShortcode("resourceLink", (url, linkText, favPath = "") => {
    let imgPath = "";
    if (url.endsWith(".zip")) {
      const dir = url.substring(0, url.lastIndexOf("/"));
      imgPath = favPath ? `${dir}${favPath}` : `${dir}/favicon.ico`;
    } else {
      const base = url.startsWith("http") ? new URL(url).origin : url;
      imgPath = favPath.startsWith("/") ? `assets${favPath}` : `${base}/${favPath || "favicon.ico"}`;
    }
    return `<li class="list-group-item">
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="text-decoration-none">
        <img src="${imgPath}" class="favicon me-2" alt="${linkText}"> ${linkText}
      </a>
    </li>`;
  });

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  return { dir: { input: "src", includes: "_includes", output: "dist" } };
};
