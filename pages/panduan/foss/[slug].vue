<script setup>
import { fossCategories, getCategory } from "~/data/foss/categories";
import { fossTools, getTool } from "~/data/foss/tools";
import { beyondFoss } from "~/data/foss/beyond";

const route = useRoute();
const { locale } = useI18n();

const t = (obj) => obj?.[locale.value] || obj?.id;

// Search across both tool lists
const allTools = [...fossTools, ...beyondFoss];
const tool = getTool(route.params.slug) || beyondFoss.find((b) => b.slug === route.params.slug);

if (!tool) {
  throw createError({ statusCode: 404, statusMessage: "Tool not found", fatal: true });
}

// Prev/next within the combined, ordered tool list
const toolIndex = allTools.findIndex((tk) => tk.slug === tool.slug);
const prevTool = toolIndex > 0 ? allTools[toolIndex - 1] : null;
const nextTool = toolIndex < allTools.length - 1 ? allTools[toolIndex + 1] : null;

const category = getCategory(tool.category);
const related = (tool.relatedSlug || [])
  .map((slug) => allTools.find((tk) => tk.slug === slug))
  .filter(Boolean);

const typeBadge = {
  foss: { id: "FOSS", en: "FOSS", class: "bg-unpad/10 text-unpad border-unpad/20" },
  freemium: { id: "Freemium", en: "Freemium", class: "bg-blue-1 text-blue-7 border-blue-2" },
  "self-hosted": { id: "Self-hosted", en: "Self-hosted", class: "bg-purple-1 text-purple-7 border-purple-2" },
  "free-edu": { id: "Edukasi", en: "Education", class: "bg-green-1 text-green-7 border-green-2" },
};

const isBeyond = beyondFoss.some((b) => b.slug === tool.slug);
const hasInstall = !!tool.install;
const hasCost = !!tool.costComparison;

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => `${tool.name} | ${$t("panduan.foss.hero.title")}`,
  description: () => t(tool.summary),
});
</script>

<template>
  <div>
    <!-- ── Hero banner ── -->

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-7xl ma px-4 pt-10 pb-24 text-center">
        <div class="flex items-center justify-center gap-4 mb-3">
          <PanduanFossLogo
            :src="tool.logo"
            :fallback-icon="tool.icon || 'i-mdi-application-cog-outline'"
            :alt="tool.name"
            size-class="w-14 h-14"
          />
        </div>
        <h1 class="text-white text-3xl sm:text-4xl font-800 m-0 mb-2 leading-tight">
          {{ tool.name }}
        </h1>
        <p class="text-white/85 text-base max-w-2xl ma mt-1 mb-2">
          {{ t(tool.tagline) }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-1.5 mt-3">
          <span
            class="text-xs bg-white/20 text-white px-3 py-0.5 rounded-full font-semibold"
          >
            {{ typeBadge[tool.type]?.[locale] || typeBadge[tool.type]?.id }}
          </span>
          <span
            class="text-xs bg-white/20 text-white px-3 py-0.5 rounded-full font-semibold"
            v-if="tool.license"
          >
            {{ tool.license }}
          </span>
          <span
            v-for="platform in tool.platforms || []"
            :key="platform"
            class="text-xs bg-white/20 text-white px-3 py-0.5 rounded-full font-semibold"
          >
            {{ platform }}
          </span>
        </div>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="catalog" />

    <!-- ── Body: sidebar + content ── -->
    <div class="max-w-7xl ma px-4 pt-10 pb-8 grid grid-cols-1 lg:(grid-cols-4) gap-6">
      <!-- Sidebar (sticky) -->
      <aside class="hidden lg:block">
        <div class="sticky top-20 flex flex-col gap-1">
          <NuxtLink
            v-for="cat in fossCategories"
            :key="cat.key"
            :to="cat.key === tool.category ? `/panduan/foss/${tool.slug}` : `/panduan/foss?kategori=${cat.key}`"
            class="flex items-center gap-2 text-sm px-3 py-1.5 rounded no-underline transition-all-200"
            :class="
              cat.key === tool.category
                ? 'bg-unpad text-white font-600'
                : 'text-gray-6 hover:bg-gray-50 hover:text-unpad'
            "
          >
            <div :class="cat.icon" class="w-4 h-4 shrink-0" />
            {{ t(cat.name) }}
          </NuxtLink>
          <hr class="border-gray-2 my-2" />
          <NuxtLink
            to="/panduan/foss/alternatif-gratis"
            class="flex items-center gap-2 text-sm px-3 py-1.5 rounded no-underline text-gray-6 hover:bg-gray-50 hover:text-unpad transition-all-200"
          >
            <div class="i-mdi-cloud-lock-outline w-4 h-4" />
            {{ $t("panduan.foss.beyond.title") }}
          </NuxtLink>
          <NuxtLink
            to="/panduan/foss/perbandingan-biaya"
            class="flex items-center gap-2 text-sm px-3 py-1.5 rounded no-underline text-gray-6 hover:bg-gray-50 hover:text-unpad transition-all-200"
          >
            <div class="i-mdi-compare-horizontal w-4 h-4" />
            {{ $t("panduan.foss.cost.title") }}
          </NuxtLink>
        </div>
      </aside>

      <!-- Main content -->
      <div class="lg:col-span-3 flex flex-col gap-6">
        <!-- Example screenshot -->
        <section class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-monitor-screenshot w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.tool.example") }}
            </h2>
          </div>
          <div class="p-5 sm:p-6">
            <PanduanFossShot :src="`/images/foss/${tool.slug}/example.png`" :alt="`${tool.name} example`" />
          </div>
        </section>

        <!-- Summary -->
        <section class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-information-outline w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.tool.summary") }}
            </h2>
          </div>
          <div class="p-5 sm:p-6 flex flex-col gap-4">
            <p class="text-sm text-gray-7 leading-relaxed m-0">
              {{ t(tool.summary) }}
            </p>
            <p class="text-sm text-gray-6 italic leading-relaxed m-0 flex items-center gap-1.5">
              <div class="i-mdi-swap-horizontal w-4 h-4 text-unpad shrink-0" />
              {{ $t("panduan.foss.altTo") }}
              <span class="font-600 not-italic text-gray-7">
                {{ (tool.replaces || []).join(", ") }}
              </span>
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <a
                v-if="tool.officialUrl"
                :href="tool.officialUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn bg-unpad text-white hover:opacity-90 text-sm py-1.5 px-5 inline-flex items-center gap-1.5"
              >
                <div class="i-mdi-open-in-new w-4 h-4" />
                {{ $t("panduan.foss.tool.officialSite") }}
              </a>
              <a
                v-if="tool.docsUrl"
                :href="tool.docsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn bg-gray-2 text-gray-6 text-sm py-1.5 px-5 inline-flex items-center gap-1.5"
              >
                <div class="i-mdi-book-open-outline w-4 h-4" />
                {{ $t("panduan.foss.tool.docs") }}
              </a>
            </div>
          </div>
        </section>

        <!-- Why for research -->
        <section class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-flask-outline w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.tool.whyResearch") }}
            </h2>
          </div>
          <div class="p-5 sm:p-6">
            <p class="text-sm text-gray-7 leading-relaxed m-0">
              {{ t(tool.whyForResearch) }}
            </p>
          </div>
        </section>

        <!-- Features -->
        <section
          v-if="tool.features && tool.features.length"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden"
        >
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-check-decagram-outline w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.tool.features") }}
            </h2>
          </div>
          <div class="p-5 sm:p-6">
            <ul class="flex flex-col gap-2 m-0 p-0 list-none">
              <li
                v-for="(feature, idx) in tool.features"
                :key="idx"
                class="flex items-start gap-2 text-sm text-gray-7 leading-relaxed"
              >
                <div class="i-mdi-check-circle w-4 h-4 text-green-6 shrink-0 mt-0.5" />
                {{ t(feature) }}
              </li>
            </ul>
          </div>
        </section>

        <!-- Cost comparison (mini) -->
        <section v-if="hasCost" class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-compare-horizontal w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.cost.title") }}
            </h2>
            <NuxtLink
              to="/panduan/foss/perbandingan-biaya"
              class="ml-auto text-xs font-600 text-unpad no-underline inline-flex items-center gap-1 hover:underline"
            >
              {{ $t("panduan.foss.cost.viewAll") }}
              <div class="i-mdi-arrow-right w-3.5 h-3.5" />
            </NuxtLink>
          </div>
          <div class="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="bg-red-50 border border-red-2 rounded-xl px-4 py-3 flex flex-col gap-1">
              <p class="text-xs text-gray-4 uppercase tracking-wide font-600 m-0 flex items-center gap-1.5">
                <div class="i-mdi-close-circle w-3.5 h-3.5 text-red-6" />
                {{ $t("panduan.foss.cost.commercial") }}
              </p>
              <p class="text-sm font-600 text-gray-8 m-0">
                {{ tool.costComparison.commercial }}
              </p>
            </div>
            <div class="bg-green-50 border border-green-2 rounded-xl px-4 py-3 flex flex-col gap-1">
              <p class="text-xs text-gray-4 uppercase tracking-wide font-600 m-0 flex items-center gap-1.5">
                <div class="i-mdi-check-circle w-3.5 h-3.5 text-green-6" />
                {{ $t("panduan.foss.cost.fossOption") }}
              </p>
              <p class="text-sm font-600 text-gray-8 m-0">
                {{ tool.costComparison.foss }}
              </p>
            </div>
          </div>
        </section>

        <!-- Beyond-FOSS limit note -->
        <section v-if="isBeyond && tool.limitNote" class="bg-yellow-50 border border-yellow-2 rounded-2xl p-5 sm:p-6 flex items-start gap-2.5">
          <div class="i-mdi-alert-outline w-4 h-4 shrink-0 text-yellow-7 mt-0.5" />
          <p class="text-sm text-gray-7 leading-relaxed m-0">
            {{ t(tool.limitNote) }}
          </p>
        </section>

        <!-- Install guide (tabbed) -->
        <section v-if="hasInstall" class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-download-outline w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.tool.install") }}
            </h2>
          </div>
          <div class="p-5 sm:p-6 flex flex-col gap-5">
            <div
              v-for="(guide, platform) in tool.install"
              :key="platform"
              class="flex flex-col gap-2"
            >
              <p class="text-sm font-700 text-gray-8 m-0 flex items-center gap-1.5 capitalize">
                <div
                  :class="
                    platform === 'windows'
                      ? 'i-mdi-microsoft-windows'
                      : platform === 'macos'
                        ? 'i-mdi-apple'
                        : 'i-mdi-linux'
                  "
                  class="w-4 h-4 text-unpad"
                />
                {{ platform }}
              </p>

              <!-- Download link -->
              <a
                v-if="guide.download"
                :href="guide.download"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-600 text-unpad no-underline hover:underline w-fit"
              >
                <div class="i-mdi-open-in-new w-3.5 h-3.5" />
                {{ $t("panduan.foss.tool.installDownload") }}: {{ guide.download.replace("https://", "").replace("http://", "").replace(/\/$/, "") }}
              </a>

              <!-- Numbered steps -->
              <ol class="flex flex-col gap-2 m-0 p-0 list-none">
                <li
                  v-for="(step, idx) in guide.steps"
                  :key="idx"
                  class="flex items-start gap-3"
                >
                  <span class="w-5 h-5 rounded-full bg-unpad text-white text-xs font-700 flex items-center justify-center shrink-0 mt-0.5">{{ idx + 1 }}</span>
                  <span class="text-sm text-gray-7 leading-relaxed" v-html="step" />
                </li>
              </ol>

              <!-- Verification -->
              <div
                v-if="guide.verify"
                class="bg-green-50 border border-green-2 rounded-xl px-4 py-3 flex items-start gap-2.5 mt-1"
              >
                <div class="i-mdi-check-circle-outline w-4 h-4 text-green-6 shrink-0 mt-0.5" />
                <p class="text-xs text-gray-7 leading-relaxed m-0">
                  <span class="font-700">{{ $t("panduan.foss.tool.installVerify") }}:</span>
                  <span v-html="guide.verify" />
                </p>
              </div>

              <!-- Warning note -->
              <div
                v-if="guide.warning"
                class="bg-yellow-50 border border-yellow-2 rounded-xl px-4 py-3 flex items-start gap-2.5 mt-1"
              >
                <div class="i-mdi-alert-outline w-4 h-4 text-yellow-7 shrink-0 mt-0.5" />
                <p class="text-xs text-gray-7 leading-relaxed m-0">
                  <span class="font-700">{{ $t("panduan.foss.tool.installWarning") }}:</span>
                  <span v-html="guide.warning" />
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Migration tips -->
        <section v-if="tool.migrationTips" class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-swap-horizontal-circle-outline w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.tool.migrationTips") }}
            </h2>
          </div>
          <div class="p-5 sm:p-6">
            <p class="text-sm text-gray-7 leading-relaxed m-0">
              {{ t(tool.migrationTips) }}
            </p>
            <NuxtLink
              to="/panduan/foss/migrasi"
              class="mt-3 inline-flex items-center gap-1 text-xs font-600 text-unpad no-underline hover:underline"
            >
              {{ $t("panduan.foss.migration.viewAll") }}
              <div class="i-mdi-arrow-right w-3.5 h-3.5" />
            </NuxtLink>
          </div>
        </section>

        <!-- Related tools -->
        <section v-if="related.length" class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
          <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
            <div class="i-mdi-link-variant w-5 h-5 text-unpad shrink-0" />
            <h2 class="text-base font-700 text-gray-8 m-0">
              {{ $t("panduan.foss.tool.related") }}
            </h2>
          </div>
          <div class="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <NuxtLink
              v-for="rel in related"
              :key="rel.slug"
              :to="`/panduan/foss/${rel.slug}`"
              class="flex items-center gap-3 bg-gray-50 border border-gray-2 rounded-xl px-4 py-3 no-underline transition-all-200 hover:border-unpad group"
            >
              <PanduanFossLogo
                :src="rel.logo"
                :fallback-icon="rel.icon"
                :alt="rel.name"
                size-class="w-8 h-8"
              />
              <div class="flex flex-col min-w-0">
                <span class="text-sm font-600 text-gray-8 m-0 group-hover:text-unpad transition-all-200">
                  {{ rel.name }}
                </span>
                <span class="text-xs text-gray-5 m-0 truncate">
                  {{ t(rel.tagline) }}
                </span>
              </div>
              <div class="i-mdi-chevron-right w-4 h-4 text-gray-3 ml-auto shrink-0" />
            </NuxtLink>
          </div>
        </section>

        <!-- Consultation -->
        <PanduanFossConsult />

        <!-- Prev / Next / Back -->
        <PanduanFossPageNav
          :prev="prevTool ? { label: prevTool.name, to: `/panduan/foss/${prevTool.slug}` } : null"
          :next="nextTool ? { label: nextTool.name, to: `/panduan/foss/${nextTool.slug}` } : null"
          :back-label="$t('panduan.foss.tool.backToHub')"
          back-to="/panduan/foss"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* prettier-ignore */
aside {
  --at-apply: hidden lg:block;
}
</style>
