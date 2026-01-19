module.exports = {
  tags: "images",
  permalink: (data) => {
    if (data.category && data.page.fileSlug) {
      return `/images/${data.category}/${data.page.fileSlug}/`;
    }
    return null;
  }
};
