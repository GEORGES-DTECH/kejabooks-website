

module.exports = function(eleventyConfig) {
  eleventyConfig.addFilter('jsonify', value => JSON.stringify(value));
  eleventyConfig.addPassthroughCopy('./src/style.css');
  eleventyConfig.addPassthroughCopy('./src/bootstrap.min.css');
  eleventyConfig.addPassthroughCopy('./src/robots.txt');
  eleventyConfig.addPassthroughCopy('./src/images');
  eleventyConfig.addPassthroughCopy('./src/mockups');
  return {
    dir: { input: 'src', includes: '_includes', output: 'public' },
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    dataTemplateEngine: 'njk',
  };
};
