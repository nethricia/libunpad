<script setup>
import "@splidejs/vue-splide/css";
import "@splidejs/vue-splide/css/core";
import { mobileMenu } from "~/composables/navMenu";
import { useSearchFunction } from "~/composables/searchFunction";

const router = useRouter();
const menu = mobileMenu();
const searchFunction = useSearchFunction();
const { finalizePendingLocaleChange } = useI18n();

router.afterEach(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
  menu.isLocaleOpen = false;

  if (menu.menuState) {
    menu.menuState = false;
    menu.isLayananOpen = false;
    menu.isTentangOpen = false;
  }
  if (searchFunction.keywords) {
    searchFunction.keywords = "";
    searchFunction.isResult = false;
  }
});

const onBeforeEnter = async () => {
  await finalizePendingLocaleChange();
};

useHead({
  meta: [{ content: "text/html; charset=UTF-8", "http-equiv": "content-type" }],
  htmlAttrs: {
    lang: "id",
  },
  link: [
    // Load all fonts via a single non-blocking preload — fires onload to swap rel to stylesheet
    {
      rel: "preload",
      as: "style",
      href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Kanit:wght@400;600;700&family=Titillium+Web:ital,wght@0,200;0,300;0,400;0,600;0,900;1,200;1,300;1,400;1,600;1,700&display=swap",
      onload: "this.onload=null;this.rel='stylesheet'",
    },
  ],
  noscript: [
    {
      innerHTML:
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Kanit:wght@400;600;700&family=Titillium+Web:ital,wght@0,200;0,300;0,400;0,600;0,900;1,200;1,300;1,400;1,600;1,700&display=swap">',
    },
  ],
  script: [
    {
      src: "https://www.instagram.com/embed.js",
      async: true,
    },
  ],
});
</script>

<template>
  <div>
    <ClientOnly>
      <div id="modal"></div>
    </ClientOnly>
    <NuxtLayout>
      <NuxtLoadingIndicator color="orange" />
      <NuxtPage :transition="{ onBeforeEnter }" />
    </NuxtLayout>
  </div>
</template>

<style>
@media print {
  .noPrint {
    display: none;
  }
}

* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  font-family:
    "Titillium Web",
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    "Open Sans",
    "Helvetica Neue",
    sans-serif;
  scroll-behavior: smooth;
  transition: all 0.2s;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family:
    "Kanit",
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    "Open Sans",
    "Helvetica Neue",
    sans-serif;
}

h1 {
  --at-apply: text-4xl;
}

h2 {
  --at-apply: text-3xl;
}

h3 {
  --at-apply: text-2xl;
}

h4 {
  --at-apply: text-xl;
}

h5 {
  --at-apply: text-lg;
}

h6 {
  --at-apply: text-base;
}

a {
  --at-apply: text-unpad underline;
}

ul {
  --at-apply: list-disc ml-10;
}

ol {
  --at-apply: list-decimal ml-10;
}

li {
  --at-apply: list-outside;
}

label {
  --at-apply: font-600 pb-2 text-base md: text-md;
}

input[type="search"],
input,
select {
  --at-apply: w-full border-1 border-unpad;
}

textarea:disabled,
select:disabled,
input:disabled {
  --at-apply: bg-gray-3 cursor-not-allowed;
}

.input-block {
  --at-apply: flex flex-col my-5 sm: w-md md: w-full;
}

.input-area {
  --at-apply: border border-unpad rounded p-3 bg-white;
}

button[type="submit"] {
  --at-apply: bg-unpad;
}

button:disabled {
  --at-apply: bg-gray text-white cursor-not-allowed;
}

strong {
  --at-apply: font-semibold;
}

.kandaga-gradient {
  --at-apply: bg-clip-text text-transparent bg-gradient-to-br from-unpad
    to-gray-500;
}

.konten-berita img {
  --at-apply: py-5;
}

/* Rich-text body rendered from Directus HTML (articles, pages, collections).
   Every page that renders sanitized CMS content should use this class so the
   typography, tables, media and code blocks look the same everywhere. */
.article-prose {
  font-size: 1.0625rem;
  line-height: 1.85;
  color: #2a2a2a;
  overflow-wrap: break-word;
}

.article-prose > *:first-child {
  margin-top: 0;
}

.article-prose > *:last-child {
  margin-bottom: 0;
}

.article-prose p {
  margin-bottom: 1.1rem;
}

.article-prose h1,
.article-prose h2,
.article-prose h3,
.article-prose h4,
.article-prose h5,
.article-prose h6 {
  color: #1a1a2e;
  line-height: 1.3;
  margin: 2.25rem 0 0.85rem;
}

.article-prose h1 {
  font-size: 1.85rem;
}

.article-prose h2 {
  font-size: 1.55rem;
}

.article-prose h3 {
  font-size: 1.3rem;
}

.article-prose h4 {
  font-size: 1.15rem;
}

.article-prose h5,
.article-prose h6 {
  font-size: 1rem;
}

.article-prose a {
  color: #b45309;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-thickness: 1px;
  text-decoration-color: rgba(180, 83, 9, 0.4);
}

.article-prose a:hover {
  color: #92400e;
  text-decoration-color: currentColor;
}

.article-prose ul {
  padding-left: 1.5rem;
  list-style: disc;
  margin-bottom: 1.1rem;
}

.article-prose ol {
  padding-left: 1.5rem;
  list-style: decimal;
  margin-bottom: 1.1rem;
}

.article-prose li {
  margin-bottom: 0.4rem;
}

.article-prose li > ul,
.article-prose li > ol {
  margin: 0.4rem 0;
}

.article-prose img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 1.75rem auto;
  border-radius: 0.85rem;
  box-shadow: 0 6px 24px rgba(26, 26, 46, 0.12);
}

.article-prose figure {
  margin: 1.75rem 0;
}

.article-prose figcaption {
  font-size: 0.8rem;
  color: #6b7280;
  text-align: center;
  margin-top: 0.5rem;
}

.article-prose blockquote {
  margin: 1.5rem 0;
  padding: 0.75rem 1.25rem;
  border-left: 4px solid #f9b129;
  background: rgba(249, 177, 41, 0.08);
  border-radius: 0 0.5rem 0.5rem 0;
  color: #4a4a4a;
}

.article-prose blockquote p:last-child {
  margin-bottom: 0;
}

/* Directus content often carries wide journal/ebook tables: render them as
   striped cards that scroll horizontally instead of overflowing the page. */
.article-prose table {
  width: 100%;
  border-collapse: collapse;
  margin: 1.5rem 0;
  font-size: 0.9rem;
  display: block;
  overflow-x: auto;
}

.article-prose thead {
  background: #1a1a2e;
  color: #ffffff;
}

.article-prose th {
  padding: 0.6rem 0.8rem;
  text-align: left;
  font-weight: 600;
}

.article-prose td {
  padding: 0.55rem 0.8rem;
  border-bottom: 1px solid #eeeeee;
}

.article-prose tbody tr:nth-child(even) {
  background: rgba(249, 177, 41, 0.06);
}

.article-prose tbody tr:hover {
  background: rgba(249, 177, 41, 0.12);
}

.article-prose code {
  background: #f3f4f6;
  padding: 0.15rem 0.4rem;
  border-radius: 0.35rem;
  font-size: 0.875em;
}

.article-prose pre {
  background: #1a1a2e;
  color: #f8f8f2;
  padding: 1rem 1.25rem;
  border-radius: 0.75rem;
  overflow-x: auto;
  margin: 1.5rem 0;
  font-size: 0.875rem;
  line-height: 1.6;
}

.article-prose pre code {
  background: transparent;
  padding: 0;
  color: inherit;
}

.article-prose hr {
  border: 0;
  height: 1px;
  background: #e5e7eb;
  margin: 2rem 0;
}

.article-prose mark {
  background: rgba(249, 177, 41, 0.35);
  padding: 0 0.2rem;
  border-radius: 0.25rem;
}

.article-prose strong {
  color: #1a1a2e;
  font-weight: 700;
}

.article-prose iframe {
  max-width: 100%;
  border-radius: 0.75rem;
  margin: 1.5rem 0;
}

.article-prose sup {
  font-size: 0.75em;
}

.content-layer {
  --at-apply: max-w-7xl ma;
}

.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translate(0, 30px);
}

.splide__pagination__page.is-active {
  --at-apply: bg-unpad;
}

.splide__pagination__page {
  --at-apply: bg-gray;
}

.splide__arrow {
  --at-apply: bg-orange-3;
}

.loader {
  border: 4px solid #ffc250;
  /* Light grey */
  border-top: 4px solid #ffffff;
  /* Blue */
  border-radius: 50%;
  width: 24px;
  height: 24px;
  animation: spin 2s linear infinite;
}

.all-initial {
  all: initial;
}

#contents > p {
  --at-apply: py-2;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

/* Safari */
@-webkit-keyframes spin {
  0% {
    -webkit-transform: rotate(0deg);
  }

  100% {
    -webkit-transform: rotate(360deg);
  }
}

::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  --at-apply: bg-gray-1;
}

::-webkit-scrollbar-thumb {
  --at-apply: bg-orange-2 rounded-xl;
}

::-webkit-scrollbar-thumb:hover {
  --at-apply: bg-orange-3;
}
</style>
