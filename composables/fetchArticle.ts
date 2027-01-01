export const fetchArticleCategory = (category: string) => {
  return {
    collection: "artikel",
    params: {
      limit: 3,
      sort: "-date_updated",
      filter: {
        kategori: category,
        status: "published",
      },
    },
  };
};

export const handleAssets = (id: string) => {
  // Directus assets are no longer publicly readable — serve them through the
  // authenticated same-origin proxy (see directusImageUrl in utilsFunction).
  return `/api/v1/directus/assets/${id}`;
};
