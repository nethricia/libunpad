<script setup>
import { osLegal } from "~/data/foss/os";

const { locale } = useI18n();
const t = (obj) => obj?.[locale.value] || obj?.id;

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Sistem Operasi: Legal Itu Mudah, Linux Itu Pilihan | Kandaga Unpad" : "Operating Systems: Legal Is Easy, Linux Is an Option | Kandaga Unpad",
  description: () => locale.value === "id" ? "Cek status lisensi Windows/macOS Anda, daftarkan lisensi resmi melalui DPSITD Unpad, dan kenali risiko aktivator KMS." : "Check your Windows/macOS license status, register official licenses via Unpad's DPSITD, and understand KMS activator risks.",
});
</script>

<template>
  <div>
    <!-- Hero -->
    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-7xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-laptop w-16 h-16 text-white/80 ma mb-4" />
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.os.heroTitle") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0">
          {{ $t("panduan.foss.os.heroSubtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="os" />

    <!-- Legal checklists -->
    <section class="max-w-7xl ma px-4 mt-10 mb-12">
      <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2 text-center">
        {{ $t("panduan.foss.os.legalTitle") }}
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div
          v-for="item in osLegal.checklists"
          :key="item.key"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex flex-col gap-2"
        >
          <div class="w-10 h-10 rounded-xl bg-green-50 border border-green-2 flex items-center justify-center">
            <div :class="item.icon" class="w-5 h-5 text-green-6" />
          </div>
          <h3 class="text-base font-700 text-gray-8 m-0 leading-snug">
            {{ t(item.title) }}
          </h3>
          <p class="text-sm text-gray-6 leading-relaxed m-0">
            {{ t(item.body) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Activator risks -->
    <section class="max-w-7xl ma px-4 mb-12">
      <div class="bg-red-50 border border-red-2 rounded-2xl p-6 sm:p-8">
        <div class="text-center mb-6">
          <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
            {{ $t("panduan.foss.os.risksTitle") }}
          </h2>
          <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
            {{ $t("panduan.foss.os.risksSubtitle") }}
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            v-for="(risk, idx) in osLegal.activatorRisks"
            :key="idx"
            class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex gap-3"
          >
            <div class="w-10 h-10 rounded-xl bg-red-50 border border-red-2 flex items-center justify-center shrink-0">
              <div class="i-mdi-alert-outline w-5 h-5 text-red-6" />
            </div>
            <div class="flex flex-col gap-1.5">
              <h3 class="text-base font-700 text-gray-8 m-0 leading-snug">
                {{ t(risk.title) }}
              </h3>
              <p class="text-sm text-gray-6 leading-relaxed m-0">
                {{ t(risk.body) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Unpad DPSITD steps -->
    <section class="max-w-3xl ma px-4 mb-12">
      <div class="text-center mb-6">
        <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
          {{ $t("panduan.foss.os.unpadTitle") }}
        </h2>
        <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
          {{ $t("panduan.foss.os.unpadSubtitle") }}
        </p>
      </div>
      <div class="flex flex-col gap-3">
        <div
          v-for="(step, idx) in osLegal.unpadSteps"
          :key="idx"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden flex items-stretch"
        >
          <div class="bg-gradient-to-br from-unpad to-kandaga w-14 flex items-center justify-center shrink-0">
            <span class="text-white text-xl font-800">{{ idx + 1 }}</span>
          </div>
          <div class="p-4 sm:p-5 flex flex-col gap-1 flex-1">
            <h3 class="text-base font-700 text-gray-8 m-0">
              {{ t(step.title) }}
            </h3>
            <p class="text-sm text-gray-6 leading-relaxed m-0">
              {{ t(step.body) }}
            </p>
          </div>
        </div>
      </div>
      <div class="mt-6 text-center">
        <a
          :href="osLegal.dpsitdUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn bg-unpad text-white hover:opacity-90 text-sm py-1.5 px-5 inline-flex items-center gap-2"
        >
          <div class="i-mdi-open-in-new w-4 h-4" />
          {{ $t("panduan.foss.os.unpadCta") }}
        </a>
      </div>
    </section>

    <!-- Linux teaser -->
    <section class="max-w-5xl ma px-4 mb-14">
      <NuxtLink
        to="/panduan/software/linux"
        class="bg-gradient-to-br from-unpad/10 to-kandaga/10 border border-unpad/20 rounded-2xl p-6 sm:p-8 no-underline flex flex-col sm:flex-row gap-4 items-start sm:items-center transition-all-300 hover:-translate-y-0.5 hover:shadow-md group"
      >
        <div class="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
          <div class="i-mdi-linux w-6 h-6 text-unpad" />
        </div>
        <div class="flex-1 flex flex-col gap-1">
          <h2 class="text-xl font-700 text-gray-8 m-0 group-hover:text-unpad transition-all-200">
            {{ $t("panduan.foss.os.linuxTeaserTitle") }}
          </h2>
          <p class="text-sm text-gray-6 leading-relaxed m-0">
            {{ $t("panduan.foss.os.linuxTeaserBody") }}
          </p>
        </div>
        <div class="i-mdi-chevron-right w-5 h-5 text-gray-3 group-hover:text-unpad transition-all-200 shrink-0" />
      </NuxtLink>
    </section>
  </div>
</template>
