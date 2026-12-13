<script setup>
import { fossCategories } from "~/data/foss/categories";
import { fossTools } from "~/data/foss/tools";
import { beyondFoss } from "~/data/foss/beyond";
import { fossMigrations } from "~/data/foss/migrations";

const { locale } = useI18n();
const route = useRoute();
const router = useRouter();

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Perangkat Lunak Bebas & Open Source | Kandaga Unpad" : "Free & Open Source Software | Kandaga Unpad",
  description: () => locale.value === "id" ? "Panduan perangkat lunak legal, gratis, dan terbuka untuk riset dan kegiatan akademik, sebagai alternatif dari perangkat lunak komersial yang mahal atau berisiko." : "A guide to legal, free, and open software for research and academic work, as alternatives to expensive or risky commercial software.",
});

const t = (obj) => obj?.[locale.value] || obj?.id;

// ── State: search + category filter ──
const search = ref("");
const activeCategory = ref(route.query.kategori || "all");

// Keep chips in sync with ?kategori= from sidebar links & browser nav
watch(
  () => route.query.kategori,
  (val) => {
    const next = val || "all";
    if (next !== activeCategory.value) {
      activeCategory.value = next;
      scrollIntoGrid();
    }
  }
);

// After filtering, bring the grid top into view (fixes dead space when a
// short/last category is selected from far down the page)
const gridEl = ref(null);
const scrollIntoGrid = () => {
  nextTick(() => {
    gridEl.value?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
};

const typeBadge = {
  foss: { id: "FOSS", en: "FOSS", class: "bg-unpad/10 text-unpad border-unpad/20" },
  freemium: { id: "Freemium", en: "Freemium", class: "bg-blue-1 text-blue-7 border-blue-2" },
  "self-hosted": { id: "Self-hosted", en: "Self-hosted", class: "bg-purple-1 text-purple-7 border-purple-2" },
  "free-edu": { id: "Edukasi", en: "Education", class: "bg-green-1 text-green-7 border-green-2" },
};

const allTools = [...fossTools, ...beyondFoss];

const filteredTools = computed(() => {
  const q = search.value.trim().toLowerCase();
  return allTools.filter((tool) => {
    const inCategory =
      activeCategory.value === "all" || tool.category === activeCategory.value;
    if (!inCategory) return false;
    if (!q) return true;
    const haystack = [
      tool.name,
      ...(tool.replaces || []),
      t(tool.summary) || "",
      t(tool.tagline) || "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
});

const toolsInCategory = (key) => filteredTools.value.filter((tool) => tool.category === key);

const setCategory = (key) => {
  activeCategory.value = key;
  // Reflect the active category in the URL so sidebar links & sharing work
  router.replace({
    query: key === "all" ? {} : { kategori: key },
  });
  scrollIntoGrid();
};
</script>

<template>
  <div>
    <!-- ── Hero banner ── -->

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-7xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-heart-circle-outline w-16 h-16 text-white/80 ma mb-4" />
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.hero.title") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0">
          {{ $t("panduan.foss.hero.subtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="catalog" />

    <!-- ── Intro strip: link back to the narrative intro ── -->
    <section v-if="activeCategory === 'all'" class="max-w-7xl ma px-4 mt-6 mb-8">
      <NuxtLink
        to="/panduan/software"
        class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden no-underline flex items-center gap-4 p-4 sm:p-5 transition-all-300 hover:-translate-y-0.5 hover:shadow-md group"
      >
        <div class="w-10 h-10 rounded-xl bg-unpad/10 flex items-center justify-center shrink-0">
          <div class="i-mdi-lightbulb-on-outline w-5 h-5 text-unpad" />
        </div>
        <div class="flex-1 flex flex-col gap-0.5">
          <span class="text-sm font-700 text-gray-8 m-0 group-hover:text-unpad transition-all-200">
            {{ $t("panduan.foss.catalog.introStripTitle") }}
          </span>
          <span class="text-xs text-gray-5 m-0">
            {{ $t("panduan.foss.catalog.introStripBody") }}
          </span>
        </div>
        <div class="i-mdi-chevron-right w-5 h-5 text-gray-3 group-hover:text-unpad transition-all-200 shrink-0" />
      </NuxtLink>
    </section>

    <!-- ── Floating quick-nav card ── -->
    <div class="max-w-3xl ma px-4 mt-10 mb-8">
      <div class="bg-white rounded-2xl shadow-lg p-4 flex flex-col sm:flex-row gap-2">
        <div class="flex items-center gap-2 flex-1 bg-gray-50 border border-gray-2 rounded-xl px-3 py-2">
          <div class="i-mdi-magnify w-5 h-5 text-gray-4 shrink-0" />
          <input
            v-model="search"
            type="text"
            :placeholder="$t('panduan.foss.searchPlaceholder')"
            class="bg-transparent outline-none border-0 border-unpad-0 text-sm text-gray-8 w-full placeholder:text-gray-4 focus:(outline-none border-0)"
          />
        </div>
        <NuxtLink
          to="/panduan/foss/perbandingan-biaya"
          class="btn bg-unpad text-white hover:opacity-90 text-sm py-1.5 px-4 inline-flex items-center gap-1.5 justify-center"
        >
          <div class="i-mdi-compare-horizontal w-4 h-4" />
          {{ $t("panduan.foss.hero.costCta") }}
        </NuxtLink>
      </div>
    </div>

    <!-- ── Why legal matters (gentle section) ── -->
    <section v-if="activeCategory === 'all'" class="max-w-7xl ma px-4 mb-10">
      <div class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
        <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
          <div class="i-mdi-shield-check-outline w-5 h-5 text-unpad shrink-0" />
          <h2 class="text-base font-700 text-gray-8 m-0">
            {{ $t("panduan.foss.whyLegal.title") }}
          </h2>
        </div>
        <div class="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            v-for="point in 3"
            :key="point"
            class="flex flex-col gap-1.5 bg-gray-50 border border-gray-2 rounded-xl px-4 py-3"
          >
            <div
              :class="
                ['i-mdi-security', 'i-mdi-file-lock-outline', 'i-mdi-school-outline'][point - 1]
              "
              class="w-5 h-5 text-unpad"
            />
            <h3 class="text-sm font-700 text-gray-8 m-0">
              {{ $t(`panduan.foss.whyLegal.point${point}Title`) }}
            </h3>
            <p class="text-sm text-gray-6 leading-relaxed m-0">
              {{ $t(`panduan.foss.whyLegal.point${point}Body`) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Category chips ── -->
    <section class="max-w-7xl ma px-4 mb-6">
      <div class="flex flex-wrap gap-1.5">
        <button
          class="text-xs font-600 px-3 py-1 rounded-full border transition-all-200 cursor-pointer"
          :class="
            activeCategory === 'all'
              ? 'bg-unpad text-white border-unpad'
              : 'bg-white text-gray-6 border-gray-2 hover:border-unpad hover:text-unpad'
          "
          @click="setCategory('all')"
        >
          {{ $t("panduan.foss.filter.all") }}
        </button>
        <button
          v-for="cat in fossCategories"
          :key="cat.key"
          class="text-xs font-600 px-3 py-1 rounded-full border transition-all-200 cursor-pointer inline-flex items-center gap-1.5"
          :class="
            activeCategory === cat.key
              ? 'bg-unpad text-white border-unpad'
              : 'bg-white text-gray-6 border-gray-2 hover:border-unpad hover:text-unpad'
          "
          @click="setCategory(cat.key)"
        >
          <div :class="cat.icon" class="w-3.5 h-3.5" />
          {{ t(cat.name) }}
        </button>
      </div>
    </section>

    <!-- ── Tool grid, grouped by category ── -->
    <section ref="gridEl" class="max-w-7xl ma px-4 mb-10 flex flex-col gap-8 scroll-mt-24">
      <template v-for="cat in fossCategories" :key="cat.key">
        <div v-if="toolsInCategory(cat.key).length > 0" class="flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <h2 class="text-xl font-700 text-gray-8 m-0 flex items-center gap-2">
              <div :class="cat.icon" class="w-5 h-5 text-unpad" />
              {{ t(cat.name) }}
            </h2>
            <p class="text-xs text-gray-5 m-0 flex flex-wrap items-center gap-1.5">
              {{ t(cat.description) }}
              <span class="text-gray-4">•</span>
              <span class="italic">
                {{ $t("panduan.foss.replaces") }}:
                {{ cat.replaces.join(", ") }}
              </span>
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <NuxtLink
              v-for="tool in toolsInCategory(cat.key)"
              :key="tool.slug"
              :to="`/panduan/foss/${tool.slug}`"
              class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex flex-col gap-2.5 no-underline transition-all-300 hover:-translate-y-0.5 hover:shadow-md no-underline group"
            >
              <div class="flex items-start gap-3">
                <PanduanFossLogo
                  :src="tool.logo"
                  :fallback-icon="tool.icon"
                  :alt="tool.name"
                  size-class="w-10 h-10"
                  />
                <div class="flex flex-col gap-1 min-w-0">
                  <h3 class="text-base font-700 text-gray-8 m-0 leading-snug group-hover:text-unpad transition-all-200">
                    {{ tool.name }}
                  </h3>
                  <span
                    class="text-xs px-2.5 py-0.5 rounded-full font-600 border w-fit"
                    :class="typeBadge[tool.type]?.class"
                  >
                    {{ typeBadge[tool.type]?.[locale] || typeBadge[tool.type]?.id }}
                  </span>
                </div>
              </div>
              <p class="text-sm text-gray-6 leading-relaxed m-0">
                {{ t(tool.summary) }}
              </p>
              <p class="text-xs text-gray-5 italic m-0 flex items-center gap-1 mt-auto">
                <div class="i-mdi-swap-horizontal w-3.5 h-3.5" />
                {{ $t("panduan.foss.altTo") }} {{ tool.replaces.join(", ") }}
              </p>
            </NuxtLink>
          </div>
        </div>
      </template>

      <!-- Empty state -->
      <div
        v-if="filteredTools.length === 0"
        class="flex flex-col items-center py-10 px-6 text-center"
      >
        <div class="i-mdi-magnify w-10 h-10 text-gray-3 ma mb-3" />
        <p class="text-gray-4 italic m-0">{{ $t("panduan.foss.empty") }}</p>
        <button
          class="btn bg-unpad text-white mt-3 text-sm py-1.5 px-5"
          @click="search = ''; setCategory('all')"
        >
          {{ $t("panduan.foss.emptyReset") }}
        </button>
      </div>
    </section>

    <!-- ── Migration strip ── -->
    <section v-if="activeCategory === 'all'" class="max-w-7xl ma px-4 mb-10">
      <div class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
        <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
          <div class="i-mdi-swap-horizontal-circle-outline w-5 h-5 text-unpad shrink-0" />
          <h2 class="text-base font-700 text-gray-8 m-0">
            {{ $t("panduan.foss.migration.title") }}
          </h2>
          <NuxtLink
            to="/panduan/foss/migrasi"
            class="ml-auto text-xs font-600 text-unpad no-underline inline-flex items-center gap-1 hover:underline"
          >
            {{ $t("panduan.foss.migration.viewAll") }}
            <div class="i-mdi-arrow-right w-3.5 h-3.5" />
          </NuxtLink>
        </div>
        <div class="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <NuxtLink
            v-for="mig in fossMigrations"
            :key="mig.slug"
            :to="`/panduan/foss/migrasi/${mig.slug}`"
            class="flex items-center gap-3 bg-gray-50 border border-gray-2 rounded-xl px-4 py-3 no-underline transition-all-200 hover:border-unpad group"
          >
            <div :class="mig.icon" class="w-5 h-5 text-unpad shrink-0" />
            <div class="flex flex-col min-w-0">
              <span class="text-sm font-600 text-gray-8 m-0 group-hover:text-unpad transition-all-200">
                {{ t(mig.title) }}
              </span>
              <span class="text-xs text-gray-5 m-0">
                {{ t(mig.duration) }} • {{ t(mig.difficulty) }}
              </span>
            </div>
            <div class="i-mdi-chevron-right w-4 h-4 text-gray-3 ml-auto shrink-0" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ── Beyond FOSS teaser ── -->
    <section v-if="activeCategory === 'all'" class="max-w-7xl ma px-4 mb-10">
      <div class="bg-blue-50 border border-blue-2 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div class="i-mdi-cloud-lock-outline w-8 h-8 text-blue-7 shrink-0" />
        <div class="flex-1">
          <h2 class="text-xl font-700 text-gray-8 m-0 mb-1">
            {{ $t("panduan.foss.beyond.title") }}
          </h2>
          <p class="text-sm text-gray-6 leading-relaxed m-0">
            {{ $t("panduan.foss.beyond.teaser") }}
          </p>
        </div>
        <NuxtLink
          to="/panduan/foss/alternatif-gratis"
          class="btn bg-white text-blue-7 border border-blue-3 text-sm py-1.5 px-5 inline-flex items-center gap-1.5 shrink-0"
        >
          {{ $t("panduan.foss.beyond.cta") }}
          <div class="i-mdi-arrow-right w-4 h-4" />
        </NuxtLink>
      </div>
    </section>

    <!-- ── Consultation banner ── -->
    <section class="max-w-7xl ma px-4 mb-14">
      <PanduanFossConsult />
    </section>
  </div>
</template>
