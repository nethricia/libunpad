<script setup>
import { linuxIntro, distroProfiles, linuxDistros, linuxGlossary, appEquivalents } from "~/data/foss/os";
import { getTool } from "~/data/foss/tools";

const { locale } = useI18n();
const t = (obj) => obj?.[locale.value] || obj?.id;

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => locale.value === "id" ? "Linux untuk Semua Orang | Kandaga Unpad" : "Linux for Everyone | Kandaga Unpad",
  description: () => locale.value === "id" ? "Panduan Linux ramah pemula: apa itu Linux, mitos vs fakta, cara mencoba tanpa instalasi, rekomendasi distro sesuai profil, kamus istilah, dan padanan aplikasi Windows/macOS." : "A beginner-friendly Linux guide: what Linux is, myths vs facts, ways to try without installing, distro recommendations by profile, a glossary, and Windows/macOS app equivalents.",
});

const distrosFor = (key) => linuxDistros.filter((d) => d.profileKey === key);
const toolFor = (slug) => (slug ? getTool(slug) : null);
</script>

<template>
  <div>
    <!-- Hero -->
    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-3xl ma px-4 pt-14 pb-24 text-center">
        <div class="i-mdi-linux w-16 h-16 text-white/80 ma mb-4" />
        <h1 class="text-white text-4xl sm:text-5xl font-800 m-0 mb-3 leading-tight">
          {{ $t("panduan.foss.linux.heroTitle") }}
        </h1>
        <p class="text-white/85 text-base sm:text-lg max-w-2xl ma mt-2 mb-0">
          {{ $t("panduan.foss.linux.heroSubtitle") }}
        </p>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="os" />

    <!-- What is Linux -->
    <section class="max-w-3xl ma px-4 mt-10 mb-12">
      <div class="bg-white rounded-2xl shadow-lg border border-gray-2 p-6">
        <h2 class="text-xl font-700 text-gray-8 m-0 mb-3 flex items-center gap-2">
          <div class="i-mdi-information-outline w-5 h-5 text-unpad" />
          {{ $t("panduan.foss.linux.whatTitle") }}
        </h2>
        <p class="text-sm text-gray-7 leading-relaxed m-0">
          {{ t(linuxIntro.whatIs) }}
        </p>
      </div>
    </section>

    <!-- Myths -->
    <section class="max-w-7xl ma px-4 mb-12">
      <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-6 text-center">
        {{ $t("panduan.foss.linux.mythsTitle") }}
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="(myth, idx) in linuxIntro.myths"
          :key="idx"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden"
        >
          <div class="px-5 py-3 bg-gray-50 border-b border-gray-1 flex items-center gap-2">
            <div :class="myth.icon" class="w-4 h-4 text-gray-4" />
            <p class="text-sm text-gray-5 italic m-0 font-600">
              {{ t(myth.myth) }}
            </p>
          </div>
          <div class="p-5 flex items-start gap-3">
            <div class="i-mdi-check-circle w-5 h-5 text-green-6 shrink-0 mt-0.5" />
            <p class="text-sm text-gray-7 leading-relaxed m-0">
              {{ t(myth.fact) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Try paths -->
    <section class="max-w-7xl ma px-4 mb-12">
      <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-6 text-center">
        {{ $t("panduan.foss.linux.tryTitle") }}
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          v-for="(path, idx) in linuxIntro.tryPaths"
          :key="idx"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex flex-col gap-2"
        >
          <div class="w-10 h-10 rounded-xl bg-unpad/10 flex items-center justify-center">
            <span class="text-unpad text-lg font-800">{{ idx + 1 }}</span>
          </div>
          <h3 class="text-base font-700 text-gray-8 m-0 leading-snug">
            {{ t(path.title) }}
          </h3>
          <p class="text-sm text-gray-6 leading-relaxed m-0">
            {{ t(path.body) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Distros by profile -->
    <section class="max-w-7xl ma px-4 mb-12">
      <div class="text-center mb-8">
        <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
          {{ $t("panduan.foss.linux.distrosTitle") }}
        </h2>
        <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
          {{ $t("panduan.foss.linux.distrosSubtitle") }}
        </p>
      </div>

      <div class="flex flex-col gap-10">
        <div v-for="profile in distroProfiles" :key="profile.key" class="flex flex-col gap-4">
          <div class="flex flex-col gap-1">
            <h3 class="text-xl font-700 text-gray-8 m-0 flex items-center gap-2">
              <div :class="profile.icon" class="w-5 h-5 text-unpad" />
              {{ t(profile.title) }}
            </h3>
            <p class="text-sm text-gray-5 m-0">
              {{ t(profile.description) }}
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="distro in distrosFor(profile.key)"
              :key="distro.slug"
              class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex flex-col gap-3"
            >
              <div class="flex items-start justify-between gap-3">
                <h4 class="text-base font-700 text-gray-8 m-0 leading-snug">
                  {{ distro.name }}
                </h4>
                <span class="text-xs bg-green-1 text-green-7 border border-green-2 px-2.5 py-0.5 rounded-full font-600 shrink-0">
                  {{ t(distro.ease) }}
                </span>
              </div>
              <p class="text-sm text-gray-6 leading-relaxed m-0">
                {{ t(distro.tagline) }}
              </p>
              <div class="grid grid-cols-2 gap-2">
                <div class="flex flex-col gap-0.5">
                  <p class="text-xs text-gray-4 uppercase tracking-wide m-0">
                    {{ $t("panduan.foss.linux.distroBase") }}
                  </p>
                  <p class="text-xs font-600 text-gray-7 m-0">
                    {{ distro.base }}
                  </p>
                </div>
                <div class="flex flex-col gap-0.5">
                  <p class="text-xs text-gray-4 uppercase tracking-wide m-0">
                    {{ $t("panduan.foss.linux.distroDesktop") }}
                  </p>
                  <p class="text-xs font-600 text-gray-7 m-0">
                    {{ distro.desktop }}
                  </p>
                </div>
              </div>
              <div class="flex flex-col gap-1">
                <p class="text-xs text-gray-4 uppercase tracking-wide font-600 m-0">
                  {{ $t("panduan.foss.linux.distroBestFor") }}
                </p>
                <ul class="flex flex-col gap-1 m-0 p-0 list-none">
                  <li
                    v-for="(reason, rIdx) in distro.bestFor"
                    :key="rIdx"
                    class="flex items-start gap-1.5 text-xs text-gray-6 leading-relaxed"
                  >
                    <div class="i-mdi-check w-3.5 h-3.5 text-green-6 shrink-0 mt-0.5" />
                    {{ t(reason) }}
                  </li>
                </ul>
              </div>
              <a
                :href="distro.downloadUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn bg-unpad text-white hover:opacity-90 text-xs py-1.5 px-4 inline-flex items-center gap-1.5 w-fit"
              >
                <div class="i-mdi-download w-3.5 h-3.5" />
                {{ $t("panduan.foss.linux.distroDownload") }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- App equivalents -->
    <section class="max-w-5xl ma px-4 mb-12">
      <div class="text-center mb-6">
        <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
          {{ $t("panduan.foss.linux.equivalentsTitle") }}
        </h2>
        <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
          {{ $t("panduan.foss.linux.equivalentsSubtitle") }}
        </p>
      </div>
      <div class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
        <div class="grid grid-cols-1 sm:grid-cols-2 divide-y sm:(divide-y divide-x) divide-gray-1">
          <div
            v-for="(eq, idx) in appEquivalents"
            :key="idx"
            class="flex items-center gap-3 px-5 py-3"
          >
            <span class="text-sm text-gray-6 flex-1">{{ eq.from }}</span>
            <div class="i-mdi-arrow-right w-4 h-4 text-unpad shrink-0" />
            <component
              :is="eq.slug ? 'NuxtLink' : 'span'"
              :to="eq.slug ? `/panduan/foss/${eq.slug}` : undefined"
              class="text-sm font-600 text-gray-8 flex-1"
              :class="eq.slug ? 'text-unpad hover:underline no-underline' : ''"
            >
              {{ eq.to }}
            </component>
          </div>
        </div>
      </div>
    </section>

    <!-- Migration steps -->
    <section class="max-w-3xl ma px-4 mb-12">
      <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-6 text-center">
        {{ $t("panduan.foss.linux.migrationTitle") }}
      </h2>
      <div class="flex flex-col gap-3">
        <div
          v-for="(step, idx) in linuxIntro.migrationSteps"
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
    </section>

    <!-- Glossary -->
    <section class="max-w-5xl ma px-4 mb-14">
      <div class="text-center mb-6">
        <h2 class="text-2xl sm:text-3xl font-800 text-gray-8 m-0 mb-2">
          {{ $t("panduan.foss.linux.glossaryTitle") }}
        </h2>
        <p class="text-sm text-gray-6 max-w-2xl ma m-0 leading-relaxed">
          {{ $t("panduan.foss.linux.glossarySubtitle") }}
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="entry in linuxGlossary"
          :key="entry.term"
          class="bg-white rounded-2xl shadow-sm border border-gray-2 p-5 flex flex-col gap-2"
        >
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-unpad/10 flex items-center justify-center shrink-0">
              <div :class="entry.icon" class="w-4.5 h-4.5 text-unpad" />
            </div>
            <h3 class="text-base font-700 text-gray-8 m-0 leading-snug">
              {{ entry.term }}
            </h3>
          </div>
          <p class="text-sm text-gray-6 leading-relaxed m-0">
            {{ t(entry.definition) }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
