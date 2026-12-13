<script setup>
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || "https://kandaga.unpad.ac.id";
const ogImage = `${siteUrl}/images/foss/og-cover.jpg`;

useHead({
  meta: [
    {
      name: "description",
      content:
        "Kandaga Library Situs Resmi Perpustakaan Universitas Padjadjaran yang menyediakan layanan informasi dan referensi bagi seluruh sivitas akademika Universitas Padjadjaran dan juga masyarakat umum.",
    },
    {
      property: "og:title",
      content:
        "Kandaga Library - Perpustakaan Universitas Padjadjaran | Kandaga Unpad",
    },
    {
      property: "og:description",
      content:
        "Kandaga Library Situs Resmi Perpustakaan Universitas Padjadjaran yang menyediakan layanan informasi dan referensi bagi seluruh sivitas akademika Universitas Padjadjaran dan juga masyarakat umum.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:site_name",
      content: "Kandaga Unpad",
    },
    {
      property: "og:image",
      content: ogImage,
    },
    {
      property: "og:image:width",
      content: "1200",
    },
    {
      property: "og:image:height",
      content: "630",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:image",
      content: ogImage,
    },
  ],
  title:
    "Kandaga Library - Perpustakaan Universitas Padjadjaran | Kandaga Unpad",
});

const state = mobileMenu();
const windowClick = () => {
  state.menuState = false;
};
</script>

<template>
  <div @click="windowClick">
    <HeroSection />
    <HomePlatforms />
    <HomeTools />
    <HomeNews />
    <HomeCollection />
  </div>
</template>

<style scoped></style>
