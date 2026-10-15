module.exports = function (eleventyConfig) {
  // Instruct Eleventy to pass these asset folders directly to the output site
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addWatchTarget("js");
  /* =================================================================
     ADD THIS BLOCK RIGHT HERE (Forces flat file output layout)
     ================================================================= */
  return {
    dir: {
      input: ".",
      output: "_site"
    },
    // This tells Eleventy to output schedule.html cleanly instead of schedule/index.html
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
