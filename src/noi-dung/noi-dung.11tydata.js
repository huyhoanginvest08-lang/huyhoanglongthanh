// Mọi bài trong thư mục này dùng khung bai-viet và có đường dẫn /bai-viet/<duong-dan>
function slugVN(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "bai-viet";
}

module.exports = {
  layout: "layouts/bai-viet.njk",
  permalink: (data) => (data.draft ? false : `/bai-viet/${slugVN(data.slug || data.title)}.html`),
};
