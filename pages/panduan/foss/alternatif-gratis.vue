<script setup>
import { beyondFoss } from "~/data/foss/beyond";
import { fossTools, getTool } from "~/data/foss/tools";
const { locale } = useI18n();
const t = (obj) => obj?.[locale.value] || obj?.id;

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Alternatif Gratis (Non-FOSS) | Kandaga Unpad" : "Free Alternatives (Non-FOSS) | Kandaga Unpad",
  description: () => locale.value === "id" ? "Opsi legal dan gratis untuk memulai tanpa membayar penuh: free-tier, self-hosted, dan program edukasi, beserta jalur FOSS-nya." : "Legal, free-to-start options: free tiers, self-hosted, and education programs, plus their FOSS upgrade paths.",
});

const typeBadge = {
  freemium: { id: "Freemium", en: "Freemium", class: "bg-blue-1 text-blue-7 border-blue-2" },
  "self-hosted": { id: "Self-hosted", en: "Self-hosted", class: "bg-purple-1 text-purple-7 border-purple-2" },
  "free-edu": { id: "Edukasi", en: "Education", class: "bg-green-1 text-green-7 border-green-2" },
};

const fossEntries = beyondFoss.filter((b) => b.type !== "foss");

// FOSS paths can point to either a catalog tool (tools.ts) or a beyond-FOSS
// entry (beyond.ts, e.g. NotebookLM → Open Notebook). Resolve both.
const getFossPath = (slug) => getTool(slug) || beyondFoss.find((b) => b.slug === slug);

const isCatalogTool = (slug) => !!getTool(slug);
</script>

<template>
  <div>
    <!-- Hero -->

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-7xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-cloud-lock-outline w-16 h-16 text-white/80 ma mb-4" />
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.beyond.heroTitle") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0">
          {{ $t("panduan.foss.beyond.heroSubtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="beyond" />

    <!-- Primer -->
    <section class="max-w-3xl ma px-4 mt-10 mb-10">
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <p class="text-sm text-gray-7 leading-relaxed m-0 mb-3">
          {{ $t("panduan.foss.beyond.primer") }}
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div class="bg-blue-50 border border-blue-2 rounded-xl px-3 py-2 text-xs font-600 text-blue-7 flex items-center gap-1.5">
            <div class="i-mdi-cloud-outline w-4 h-4" />
            {{ $t("panduan.foss.beyond.badgeFreemium") }}
          </div>
          <div class="bg-purple-50 border border-purple-2 rounded-xl px-3 py-2 text-xs font-600 text-purple-7 flex items-center gap-1.5">
            <div class="i-mdi-server-outline w-4 h-4" />
            {{ $t("panduan.foss.beyond.badgeSelfHosted") }}
          </div>
          <div class="bg-green-50 border border-green-2 rounded-xl px-3 py-2 text-xs font-600 text-green-7 flex items-center gap-1.5">
            <div class="i-mdi-school-outline w-4 h-4" />
            {{ $t("panduan.foss.beyond.badgeEdu") }}
          </div>
        </div>
      </div>
    </section>

    <!-- Entries -->
    <section class="max-w-5xl ma px-4 mb-10 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="entry in fossEntries"
        :key="entry.slug"
        class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex flex-col gap-3"
      >
        <div class="flex items-start gap-3">
          <PanduanFossLogo
            :src="entry.logo"
            :fallback-icon="entry.icon"
            :alt="entry.name"
            size-class="w-10 h-10"
            />
          <div class="flex flex-col gap-1 min-w-0">
            <h2 class="text-base font-700 text-gray-8 m-0 leading-snug">
              {{ entry.name }}
            </h2>
            <span
              class="text-xs px-2.5 py-0.5 rounded-full font-600 border w-fit"
              :class="typeBadge[entry.type]?.class"
            >
              {{ typeBadge[entry.type]?.[locale] || typeBadge[entry.type]?.id }}
            </span>
          </div>
        </div>

        <p class="text-sm text-gray-6 leading-relaxed m-0">
          {{ t(entry.summary) }}
        </p>

        <div
          v-if="entry.limitNote"
          class="bg-yellow-50 border border-yellow-2 rounded-xl px-4 py-3 flex items-start gap-2.5"
        >
          <div class="i-mdi-alert-outline w-4 h-4 text-yellow-7 shrink-0 mt-0.5" />
          <p class="text-xs text-gray-7 leading-relaxed m-0">
            {{ t(entry.limitNote) }}
          </p>
        </div>

        <!-- FOSS upgrade path -->
        <div
          v-if="entry.fossPath && getFossPath(entry.fossPath)"
          class="bg-green-50 border border-green-2 rounded-xl px-4 py-3 flex items-center gap-2.5"
        >
          <div class="i-mdi-arrow-up-circle-outline w-4 h-4 text-green-6 shrink-0" />
          <p class="text-xs text-gray-7 m-0 flex-1">
            {{ $t("panduan.foss.beyond.fossPath") }}:
          </p>
          <NuxtLink
            :to="`/panduan/foss/${entry.fossPath}`"
            class="text-xs font-600 text-unpad no-underline hover:underline inline-flex items-center gap-1"
          >
            {{ getFossPath(entry.fossPath).name }}
            <div class="i-mdi-arrow-right w-3 h-3" />
          </NuxtLink>
        </div>

        <div class="flex gap-2 mt-auto pt-1">
          <a
            :href="entry.officialUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn bg-unpad text-white hover:opacity-90 text-xs py-1.5 px-4 inline-flex items-center gap-1.5"
          >
            <div class="i-mdi-open-in-new w-3.5 h-3.5" />
            {{ $t("panduan.foss.tool.officialSite") }}
          </a>
          <NuxtLink
            v-if="entry.fossPath"
            :to="`/panduan/foss/${entry.fossPath}`"
            class="btn bg-gray-2 text-gray-6 text-xs py-1.5 px-4 inline-flex items-center gap-1.5"
          >
            <div class="i-mdi-arrow-up-circle-outline w-3.5 h-3.5" />
            {{ $t("panduan.foss.beyond.fossCta") }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Consultation + back -->
    <section class="max-w-3xl ma px-4 mb-14 flex flex-col gap-6">
      <PanduanFossConsult />
      <PanduanFossPageNav
        :back-label="$t('panduan.foss.tool.backToHub')"
        back-to="/panduan/foss"
      />
    </section>
  </div>
</template>
