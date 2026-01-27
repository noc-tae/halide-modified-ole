const Image = require("@11ty/eleventy-img");
const path = require("path");
const htmlmin = require("html-minifier-terser");

module.exports = function (eleventyConfig) {

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/audio");
  eleventyConfig.addPassthroughCopy("src/downloads");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/.htaccess");
  eleventyConfig.addPassthroughCopy("src/_headers");

  eleventyConfig.addFilter("getThumbnail", function (imagePath) {
    if (!imagePath) return '';
    const parts = imagePath.split('/');
    const category = parts[2];
    const filename = parts[parts.length - 1];
    const baseName = path.basename(filename, path.extname(filename));
    return `/img/thumbnails/${category}/${baseName}-thumb.webp`;
  });

  eleventyConfig.addFilter("getImageForThumbnail", function (imageData) {
    // Handle both single image (imagePath) and multiple images (images array)
    if (imageData.images && imageData.images.length > 0) {
      return imageData.images[0].path;
    }
    return imageData.imagePath || '';
  });

  const markdownIt = require("markdown-it");
  const md = markdownIt({ html: true, breaks: true, linkify: true });
  eleventyConfig.addPairedShortcode("markdown", (content) => {
    return md.render(content);
  });

  eleventyConfig.addTransform("htmlmin", function (content, outputPath) {
    if (process.env.NODE_ENV === "production" && outputPath && outputPath.endsWith(".html")) {
      return htmlmin.minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
        minifyCSS: true,
        minifyJS: true,
        keepClosingSlash: true
      });
    }
    return content;
  });

  eleventyConfig.addNunjucksAsyncShortcode("image", async function (src, alt, sizes = "100vw") {
    let metadata = await Image(src, {
      widths: [400, 800, 1200, 1600],
      formats: ["webp", "jpeg"],
      outputDir: "./_site/img/",
      urlPath: "/img/",
      filenameFormat: function (id, src, width, format, options) {
        const extension = path.extname(src);
        const name = path.basename(src, extension);
        return `${name}-${width}w.${format}`;
      }
    });

    let imageAttributes = {
      alt,
      sizes,
      loading: "lazy",
      decoding: "async",
    };

    return Image.generateHTML(metadata, imageAttributes);
  });

  eleventyConfig.addNunjucksAsyncShortcode("imageDownload", async function (src) {
    let metadata = await Image(src, {
      widths: [2000],
      formats: ["jpeg"],
      outputDir: "./_site/downloads/",
      urlPath: "/downloads/",
      filenameFormat: function (id, src, width, format, options) {
        const extension = path.extname(src);
        const name = path.basename(src, extension);
        return `${name}-highres.${format}`;
      }
    });

    return metadata.jpeg[0].url;
  });

  eleventyConfig.addFilter("getAllTags", function (collections) {
    let tagSet = new Set();
    collections.forEach(item => {
      if (item.data.tags) {
        item.data.tags.forEach(tag => tagSet.add(tag));
      }
    });
    return Array.from(tagSet).sort();
  });

  eleventyConfig.addFilter("filterByTag", function (images, tag) {
    if (!tag) return images;
    return images.filter(img => img.data.tags && img.data.tags.includes(tag));
  });

  eleventyConfig.addFilter("filterByCategory", function (images, category) {
    return images.filter(img => img.data.category === category);
  });

  eleventyConfig.addFilter("head", function (array, n = 1) {
    if (!Array.isArray(array)) return [];
    return array.slice(0, n);
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};