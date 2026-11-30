// Cấu hình Eleventy: biến nội dung trong src/ thành website trong _site/
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // Bài viết: mọi file .md trong src/bai-viet, bỏ bài nháp, mới nhất lên đầu
  eleventyConfig.addCollection("baiViet", (api) =>
    api.getFilteredByGlob("src/noi-dung/bai-viet/*.md")
      .filter((p) => !p.data.draft)
      .sort((a, b) => b.date - a.date)
  );

  // Ngày kiểu Việt Nam: 28/11/2026
  eleventyConfig.addFilter("ngayVN", (d) => {
    const x = new Date(d);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(x.getUTCDate())}/${p(x.getUTCMonth() + 1)}/${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  // Đường dẫn ảnh: "images/a.jpg" -> "/images/a.jpg"
  eleventyConfig.addFilter("src", (s) => {
    if (!s) return "";
    s = String(s);
    return /^(https?:)?\//.test(s) ? s : "/" + s.replace(/^\.?\//, "");
  });
  // Đường dẫn tuyệt đối (cho Google, Facebook)
  eleventyConfig.addFilter("abs", function (s) {
    if (!s) return "";
    s = String(s);
    if (/^https?:/.test(s)) return s;
    return "https://huyhoanglongthanh.com" + (s.startsWith("/") ? s : "/" + s);
  });
  // Bỏ ".html" để có đường dẫn gọn
  eleventyConfig.addFilter("cleanUrl", (u) => String(u || "").replace(/\.html$/, "").replace(/\/index$/, "/"));
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("except", (arr, url) => (arr || []).filter((p) => p.url !== url));
  // JSON an toàn khi đặt trong <script>
  eleventyConfig.addFilter("jsonScript", (o) => JSON.stringify(o).replace(/</g, "\\u003c"));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
};
