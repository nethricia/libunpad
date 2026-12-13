<script setup>
const { locale } = useI18n();

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Adopsi FOSS untuk Fakultas & Dosen | Kandaga Unpad" : "FOSS Adoption for Faculties & Lecturers | Kandaga Unpad",
  description: () => locale.value === "id" ? "Panduan mengintegrasikan perangkat lunak FOSS ke dalam kurikulum, laboratorium, dan administrasi fakultas." : "A guide to integrating FOSS into faculty curricula, laboratories, and administration.",
});

const steps = [
  {
    icon: "i-mdi-clipboard-text-search-outline",
    titleKey: "step1Title",
    bodyKey: "step1Body",
  },
  {
    icon: "i-mdi-flask-outline",
    titleKey: "step2Title",
    bodyKey: "step2Body",
  },
  {
    icon: "i-mdi-school-outline",
    titleKey: "step3Title",
    bodyKey: "step3Body",
  },
  {
    icon: "i-mdi-server-network-outline",
    titleKey: "step4Title",
    bodyKey: "step4Body",
  },
  {
    icon: "i-mdi-account-group-outline",
    titleKey: "step5Title",
    bodyKey: "step5Body",
  },
];
</script>

<template>
  <div>
    <!-- Hero -->

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-7xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-domain w-16 h-16 text-white/80 ma mb-4" />
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.adoption.heroTitle") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0">
          {{ $t("panduan.foss.adoption.heroSubtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="adoption" />

    <!-- Intro -->
    <section class="max-w-3xl ma px-4 mt-10 mb-10">
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <p class="text-sm text-gray-7 leading-relaxed m-0">
          {{ $t("panduan.foss.adoption.intro") }}
        </p>
      </div>
    </section>

    <!-- Steps -->
    <section class="max-w-3xl ma px-4 mb-10 flex flex-col gap-4">
      <div
        v-for="(step, idx) in steps"
        :key="idx"
        class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden"
      >
        <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
          <div class="w-8 h-8 rounded-full bg-unpad text-white font-700 text-sm flex items-center justify-center shrink-0">
            {{ idx + 1 }}
          </div>
          <div :class="step.icon" class="w-5 h-5 text-unpad shrink-0" />
          <h2 class="text-base font-700 text-gray-8 m-0">
            {{ $t(`panduan.foss.adoption.${step.titleKey}`) }}
          </h2>
        </div>
        <div class="p-5 sm:p-6">
          <p class="text-sm text-gray-7 leading-relaxed m-0">
            {{ $t(`panduan.foss.adoption.${step.bodyKey}`) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Benefits summary -->
    <section class="max-w-3xl ma px-4 mb-10">
      <div class="bg-green-50 border border-green-2 rounded-2xl p-5 sm:p-6">
        <h2 class="text-xl font-700 text-gray-8 m-0 mb-3 flex items-center gap-2">
          <div class="i-mdi-chart-line w-5 h-5 text-green-6" />
          {{ $t("panduan.foss.adoption.benefitsTitle") }}
        </h2>
        <ul class="flex flex-col gap-2 m-0 p-0 list-none">
          <li
            v-for="n in 4"
            :key="n"
            class="flex items-start gap-2 text-sm text-gray-7 leading-relaxed"
          >
            <div class="i-mdi-check-circle w-4 h-4 text-green-6 shrink-0 mt-0.5" />
            {{ $t(`panduan.foss.adoption.benefit${n}`) }}
          </li>
        </ul>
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
