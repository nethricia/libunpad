<script setup>
import { fossMigrations } from "~/data/foss/migrations";

const { locale } = useI18n();
const t = (obj) => obj?.[locale.value] || obj?.id;

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Panduan Migrasi ke FOSS | Kandaga Unpad" : "Migration Guides to FOSS | Kandaga Unpad",
  description: () => locale.value === "id" ? "Langkah demi langkah berpindah dari perangkat lunak komersial ke alternatif FOSS, selesai dalam satu sore." : "Step-by-step guides for switching from commercial software to FOSS alternatives, done in one afternoon.",
});
</script>

<template>
  <div>
    <!-- Hero -->

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-7xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-swap-horizontal-circle-outline w-16 h-16 text-white/80 ma mb-4" />
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.migration.heroTitle") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0">
          {{ $t("panduan.foss.migration.heroSubtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="migrasi" />

    <!-- Cards -->
    <section class="max-w-7xl ma px-4 mt-10 mb-14">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <NuxtLink
          v-for="mig in fossMigrations"
          :key="mig.slug"
          :to="`/panduan/foss/migrasi/${mig.slug}`"
          class="bg-white rounded-2xl shadow-lg border border-gray-2 p-5 flex flex-col gap-3 no-underline transition-all-300 hover:-translate-y-0.5 group"
        >
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-unpad/10 flex items-center justify-center shrink-0">
              <div :class="mig.icon" class="w-5 h-5 text-unpad" />
            </div>
            <h2 class="text-base font-700 text-gray-8 m-0 leading-snug group-hover:text-unpad transition-all-200">
              {{ t(mig.title) }}
            </h2>
          </div>
          <div class="flex gap-1.5 flex-wrap">
            <span class="text-xs bg-gray-1 text-gray-6 px-2.5 py-0.5 rounded-full font-600 inline-flex items-center gap-1">
              <div class="i-mdi-clock-outline w-3.5 h-3.5" />
              {{ t(mig.duration) }}
            </span>
            <span class="text-xs bg-gray-1 text-gray-6 px-2.5 py-0.5 rounded-full font-600 inline-flex items-center gap-1">
              <div class="i-mdi-gauge-low w-3.5 h-3.5" />
              {{ t(mig.difficulty) }}
            </span>
          </div>
          <p class="text-sm text-gray-6 leading-relaxed m-0">
            {{ t(mig.intro) }}
          </p>
        </NuxtLink>
      </div>

      <PanduanFossPageNav
        :back-label="$t('panduan.foss.tool.backToHub')"
        back-to="/panduan/foss"
      />
    </section>
  </div>
</template>
