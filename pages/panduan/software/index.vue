<script setup>
const { locale } = useI18n();

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Perangkat Lunak Bebas & Open Source untuk Riset | Kandaga Unpad" : "Free & Open Source Software for Research | Kandaga Unpad",
  description: () => locale.value === "id" ? "Perangkat lunak seharusnya menjadi jalan, bukan penghalang yang harus dibayar. Kenali bagaimana lisensi komersial membatasi riset dan bagaimana FOSS membuka jalannya." : "Software should be a road, not a toll gate. See how commercial licensing constrains research and how FOSS opens the way.",
});

const constraintIcons = ["i-mdi-cash-remove", "i-mdi-lock-outline", "i-mdi-alert-outline"];
const openIcons = ["i-mdi-download-circle-outline", "i-mdi-file-key-outline", "i-mdi-flask-outline", "i-mdi-account-group-outline"];
</script>

<template>
  <div>

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-3xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-heart-circle-outline w-16 h-16 text-white/80 ma mb-4" />
        <p class="uppercase tracking-widest text-xs text-white/70 mb-2">
          {{ $t("panduan.foss.intro.hero.label") }}
        </p>
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.intro.hero.title") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0 leading-relaxed">
          {{ $t("panduan.foss.intro.hero.subtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="intro" />

    <!-- Story cards -->
    <section class="max-w-5xl ma px-4 mt-10 mb-12">
      <div class="bg-white rounded-2xl shadow-lg border border-gray-2 overflow-hidden">
        <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
          <div class="i-mdi-book-open-variant w-5 h-5 text-unpad shrink-0" />
          <h2 class="text-base font-700 text-gray-8 m-0">
            {{ $t("panduan.foss.intro.story.title") }}
          </h2>
        </div>
        <div class="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            v-for="n in 3"
            :key="n"
            class="flex flex-col gap-2 bg-gray-50 border border-gray-2 rounded-xl px-4 py-4"
            :class="n === 3 ? 'md:col-span-1 md:bg-unpad/5 md:border-unpad/20' : ''"
          >
            <div
              :class="n === 1 ? 'i-mdi-file-document-remove-outline' : n === 2 ? 'i-mdi-virus-outline' : 'i-mdi-lightbulb-on-outline'"
              class="w-6 h-6"
              :style="{ color: n === 3 ? '#F9B129' : undefined }"
            />
            <p class="text-sm text-gray-7 leading-relaxed m-0">
              {{ $t(`panduan.foss.intro.story.p${n}`) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Constraints -->
    <section class="max-w-7xl ma px-4 mb-12">
      <div class="text-center mb-6">
        <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
          {{ $t("panduan.foss.intro.constraints.title") }}
        </h2>
        <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
          {{ $t("panduan.foss.intro.constraints.subtitle") }}
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          v-for="n in 3"
          :key="n"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex flex-col gap-2 transition-all-300 hover:-translate-y-0.5 hover:shadow-md"
        >
          <div
            class="w-10 h-10 rounded-xl bg-red-50 border border-red-2 flex items-center justify-center mb-1"
          >
            <div :class="constraintIcons[n - 1]" class="w-5 h-5 text-red-6" />
          </div>
          <h3 class="text-base font-700 text-gray-8 m-0 leading-snug">
            {{ $t(`panduan.foss.intro.constraints.c${n}.title`) }}
          </h3>
          <p class="text-sm text-gray-6 leading-relaxed m-0">
            {{ $t(`panduan.foss.intro.constraints.c${n}.body`) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Open path -->
    <section class="max-w-7xl ma px-4 mb-12">
      <div class="bg-gradient-to-br from-unpad/10 to-kandaga/10 border border-unpad/20 rounded-2xl p-6 sm:p-8">
        <div class="text-center mb-6">
          <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
            {{ $t("panduan.foss.intro.open.title") }}
          </h2>
          <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
            {{ $t("panduan.foss.intro.open.subtitle") }}
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            v-for="n in 4"
            :key="n"
            class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex gap-3"
          >
            <div class="w-10 h-10 rounded-xl bg-unpad/10 flex items-center justify-center shrink-0">
              <div :class="openIcons[n - 1]" class="w-5 h-5 text-unpad" />
            </div>
            <div class="flex flex-col gap-1.5">
              <h3 class="text-base font-700 text-gray-8 m-0 leading-snug">
                {{ $t(`panduan.foss.intro.open.o${n}.title`) }}
              </h3>
              <p class="text-sm text-gray-6 leading-relaxed m-0">
                {{ $t(`panduan.foss.intro.open.o${n}.body`) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Learning path -->
    <section class="max-w-3xl ma px-4 mb-12">
      <div class="text-center mb-6">
        <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
          {{ $t("panduan.foss.intro.path.title") }}
        </h2>
        <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
          {{ $t("panduan.foss.intro.path.subtitle") }}
        </p>
      </div>
      <div class="flex flex-col gap-3">
        <NuxtLink
          v-for="n in 4"
          :key="n"
          :to="['/panduan/software/os', '/panduan/foss', '/panduan/foss/migrasi', '/panduan/foss#konsultasi'][n - 1]"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden no-underline flex items-stretch transition-all-300 hover:-translate-y-0.5 hover:shadow-md group"
        >
          <div class="bg-gradient-to-br from-unpad to-kandaga w-14 flex items-center justify-center shrink-0">
            <span class="text-white text-xl font-800">{{ n }}</span>
          </div>
          <div class="p-4 sm:p-5 flex flex-col gap-1 flex-1">
            <h3 class="text-base font-700 text-gray-8 m-0 group-hover:text-unpad transition-all-200">
              {{ $t(`panduan.foss.intro.path.s${n}.title`) }}
            </h3>
            <p class="text-sm text-gray-6 leading-relaxed m-0">
              {{ $t(`panduan.foss.intro.path.s${n}.body`) }}
            </p>
          </div>
          <div class="flex items-center pr-4 text-gray-3 group-hover:text-unpad transition-all-200">
            <div class="i-mdi-chevron-right w-5 h-5" />
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- CTA -->
    <section class="max-w-3xl ma px-4 mb-14">
      <div class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
        <div class="bg-gradient-to-br from-unpad to-kandaga px-5 sm:px-6 py-4 flex items-center gap-3">
          <div class="i-mdi-compass-outline w-5 h-5 text-white shrink-0" />
          <h2 class="text-base font-700 text-white m-0">
            {{ $t("panduan.foss.intro.cta.title") }}
          </h2>
        </div>
        <div class="p-5 sm:p-6 flex flex-col gap-4">
          <p class="text-sm text-gray-7 leading-relaxed m-0">
            {{ $t("panduan.foss.intro.cta.body") }}
          </p>
          <div class="flex flex-col sm:flex-row gap-2">
            <NuxtLink
              to="/panduan/foss"
              class="btn bg-unpad text-white hover:opacity-90 text-sm py-1.5 px-5 inline-flex items-center gap-2 justify-center"
            >
              <div class="i-mdi-apps w-4 h-4" />
              {{ $t("panduan.foss.intro.cta.catalog") }}
            </NuxtLink>
            <NuxtLink
              to="/panduan/foss/perbandingan-biaya"
              class="btn bg-gray-2 text-gray-6 text-sm py-1.5 px-5 inline-flex items-center gap-2 justify-center"
            >
              <div class="i-mdi-compare-horizontal w-4 h-4" />
              {{ $t("panduan.foss.intro.cta.cost") }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Consultation card -->
    <section class="max-w-3xl ma px-4 mb-14">
      <PanduanFossConsult />
    </section>
  </div>
</template>
