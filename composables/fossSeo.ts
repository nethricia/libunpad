// Shared SEO/OG helper for FOSS guide pages.
// Builds complete Open Graph + Twitter meta from title/description.
// Usage:
//   const { setFossSeo } = useFossSeo();
//   setFossSeo({ title: () => "...", description: () => "..." });
export const useFossSeo = () => {
  const config = useRuntimeConfig();
  const siteUrl = (config.public.siteUrl as string) || "https://kandaga.unpad.ac.id";
  const route = useRoute();

  const setFossSeo = (opts: {
    title: string | (() => string);
    description: string | (() => string);
  }) => {
    const image = `${siteUrl}/images/foss/og-cover.jpg`;

    useSeoMeta({
      title: opts.title,
      description: opts.description,
      ogTitle: opts.title,
      ogDescription: opts.description,
      ogImage: image,
      ogImageWidth: "1200",
      ogImageHeight: "630",
      ogType: "website",
      ogUrl: () => `${siteUrl}${route.path}`,
      ogSiteName: "Kandaga Unpad",
      twitterCard: "summary_large_image",
      twitterTitle: opts.title,
      twitterDescription: opts.description,
      twitterImage: image,
    });
  };

  return { setFossSeo, siteUrl };
};
