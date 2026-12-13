<script setup>
import { fossCategories } from "~/data/foss/categories";
import { fossTools } from "~/data/foss/tools";
import { beyondFoss } from "~/data/foss/beyond";

const { locale } = useI18n();
const t = (obj) => obj?.[locale.value] || obj?.id;

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Perbandingan Biaya Perangkat Lunak | Kandaga Unpad" : "Software Cost Comparison | Kandaga Unpad",
  description: () => locale.value === "id" ? "Bandingkan biaya lisensi komersial dengan alternatif FOSS yang legal dan gratis, demi mahasiswa, dosen, dan fakultas." : "Compare commercial license costs with legal, free FOSS alternatives for students, lecturers, and faculties.",
});

const allTools = [...fossTools, ...beyondFoss].filter((tool) => tool.costComparison);

const getCategoryName = (key) => {
  const cat = fossCategories.find((c) => c.key === key);
  return cat ? t(cat.name) : key;
};
</script>

<template>
  <div>
    <!-- Hero -->

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-7xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-compare-horizontal w-16 h-16 text-white/80 ma mb-4" />
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.cost.heroTitle") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0">
          {{ $t("panduan.foss.cost.heroSubtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="cost" />

    <!-- Table -->
    <section class="max-w-7xl ma px-4 mt-10 mb-14">
      <div class="bg-white rounded-2xl shadow-lg border border-gray-2 overflow-hidden">
        <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
          <div class="i-mdi-cash-multiple w-5 h-5 text-unpad shrink-0" />
          <h2 class="text-base font-700 text-gray-8 m-0">
            {{ $t("panduan.foss.cost.tableTitle") }}
          </h2>
        </div>

        <!-- Desktop table -->
        <div class="hidden md:block overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-2 bg-gray-50 text-left">
                <th class="px-5 py-3 font-700 text-gray-8">{{ $t("panduan.foss.cost.colCategory") }}</th>
                <th class="px-5 py-3 font-700 text-gray-8">{{ $t("panduan.foss.cost.colTool") }}</th>
                <th class="px-5 py-3 font-700 text-gray-8">{{ $t("panduan.foss.cost.colReplaces") }}</th>
                <th class="px-5 py-3 font-700 text-gray-8">{{ $t("panduan.foss.cost.colCommercial") }}</th>
                <th class="px-5 py-3 font-700 text-gray-8">{{ $t("panduan.foss.cost.colFoss") }}</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="tool in allTools"
                :key="tool.slug"
                class="border-b border-gray-1 hover:bg-gray-50 transition-all-200"
              >
                <td class="px-5 py-3 text-gray-6">{{ getCategoryName(tool.category) }}</td>
                <td class="px-5 py-3">
                  <NuxtLink
                    :to="`/panduan/foss/${tool.slug}`"
                    class="font-600 text-unpad no-underline hover:underline inline-flex items-center gap-1.5"
                  >
                    <PanduanFossLogo
                      :src="tool.logo"
                      :fallback-icon="tool.icon"
                      :alt="tool.name"
                      size-class="w-5 h-5 rounded"
                      />
                    {{ tool.name }}
                  </NuxtLink>
                </td>
                <td class="px-5 py-3 text-gray-6 text-xs">{{ (tool.replaces || []).join(", ") }}</td>
                <td class="px-5 py-3 text-gray-7">
                  <span class="inline-flex items-center gap-1.5">
                    <div class="i-mdi-close-circle w-3.5 h-3.5 text-red-6 shrink-0" />
                    {{ tool.costComparison.commercial }}
                  </span>
                </td>
                <td class="px-5 py-3 text-gray-7">
                  <span class="inline-flex items-center gap-1.5">
                    <div class="i-mdi-check-circle w-3.5 h-3.5 text-green-6 shrink-0" />
                    {{ tool.costComparison.foss }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mobile cards -->
        <div class="md:hidden p-4 flex flex-col gap-3">
          <div
            v-for="tool in allTools"
            :key="tool.slug"
            class="bg-gray-50 border border-gray-2 rounded-xl p-4 flex flex-col gap-2"
          >
            <NuxtLink
              :to="`/panduan/foss/${tool.slug}`"
              class="font-700 text-unpad no-underline text-sm inline-flex items-center gap-2"
            >
              <PanduanFossLogo
                :src="tool.logo"
                :fallback-icon="tool.icon"
                :alt="tool.name"
                size-class="w-5 h-5 rounded"
                />
              {{ tool.name }}
            </NuxtLink>
            <p class="text-xs text-gray-5 m-0">{{ getCategoryName(tool.category) }}</p>
            <p class="text-sm text-gray-7 m-0 flex items-start gap-1.5">
              <div class="i-mdi-close-circle w-3.5 h-3.5 text-red-6 shrink-0 mt-0.5" />
              {{ tool.costComparison.commercial }}
            </p>
            <p class="text-sm text-gray-7 m-0 flex items-start gap-1.5">
              <div class="i-mdi-check-circle w-3.5 h-3.5 text-green-6 shrink-0 mt-0.5" />
              {{ tool.costComparison.foss }}
            </p>
          </div>
        </div>
      </div>

      <!-- Note -->
      <div class="bg-blue-50 border border-blue-2 rounded-2xl px-5 py-4 mt-6 flex items-start gap-2.5">
        <div class="i-mdi-information-outline w-4 h-4 text-blue-7 shrink-0 mt-0.5" />
        <p class="text-sm text-gray-7 leading-relaxed m-0">
          {{ $t("panduan.foss.cost.disclaimer") }}
        </p>
      </div>

      <PanduanFossPageNav
        :back-label="$t('panduan.foss.tool.backToHub')"
        back-to="/panduan/foss"
      />
    </section>
  </div>
</template>
