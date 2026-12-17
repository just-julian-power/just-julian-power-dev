export default function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/assets");

    eleventyConfig.addShortcode("navItem", function (text, url) {
      return `<a class="nav-link" href="${url}"> ${text} </a>`;
    });

    return {
        dir: {
            input: "src",
            output: "public",
        },
    };
}
