<script setup>
import { fossMigrations, getMigration } from "~/data/foss/migrations";

const route = useRoute();
const { locale } = useI18n();
const t = (obj) => obj?.[locale.value] || obj?.id;

const mig = getMigration(route.params.slug);
if (!mig) {
  throw createError({ statusCode: 404, statusMessage: "Migration guide not found", fatal: true });
}

const index = fossMigrations.findIndex((m) => m.slug === mig.slug);
const prev = index > 0 ? fossMigrations[index - 1] : null;
const next = index < fossMigrations.length - 1 ? fossMigrations[index + 1] : null;

const { setFossSeo } = useFossSeo();

setFossSeo({
  title: () => `${t(mig.title)} | ${$t("panduan.foss.migration.heroTitle")}`,
  description: () => t(mig.intro),
});
</script>

<template>
  <div>
    <!-- Hero -->

    <div class="bg-gradient-to-br from-unpad to-kandaga">
      <div class="max-w-3xl ma px-4 pt-10 pb-24 text-center">
        <div class="w-16 h-16 rounded-2xl bg-white/20 ma mb-4 flex items-center justify-center">
          <div :class="mig.icon" class="w-9 h-9 text-white" />
        </div>
        <h1 class="text-white text-3xl sm:text-4xl font-800 m-0 mb-2 leading-tight">
          {{ t(mig.title) }}
        </h1>
        <div class="flex flex-wrap items-center justify-center gap-1.5 mt-3">
          <span class="text-xs bg-white/20 text-white px-3 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
            <div class="i-mdi-clock-outline w-3.5 h-3.5" />
            {{ t(mig.duration) }}
          </span>
          <span class="text-xs bg-white/20 text-white px-3 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
            <div class="i-mdi-gauge-low w-3.5 h-3.5" />
            {{ t(mig.difficulty) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Section navigation -->
    <PanduanFossNav active="migrasi" />

    <!-- Content -->
    <div class="max-w-3xl ma px-4 pt-10 pb-8 flex flex-col gap-6">
      <!-- Intro -->
      <div class="bg-blue-50 border border-blue-2 rounded-2xl px-5 py-4 flex items-start gap-2.5">
        <div class="i-mdi-information-outline w-4 h-4 text-blue-7 shrink-0 mt-0.5" />
        <p class="text-sm text-gray-7 leading-relaxed m-0">
          {{ t(mig.intro) }}
        </p>
      </div>

      <!-- Steps -->
      <section class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
        <div class="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-1 bg-gray-50">
          <div class="i-mdi-format-list-numbered w-5 h-5 text-unpad shrink-0" />
          <h2 class="text-base font-700 text-gray-8 m-0">
            {{ $t("panduan.foss.migration.steps") }}
          </h2>
        </div>
        <div class="p-5 sm:p-6 flex flex-col">
          <div
            v-for="(step, idx) in mig.steps"
            :key="idx"
            class="flex items-start gap-4"
            :class="idx < mig.steps.length - 1 ? 'pb-6' : ''"
          >
            <!-- Step number + connector -->
            <div class="flex flex-col items-center shrink-0">
              <div
                class="w-7 h-7 rounded-full bg-unpad text-white text-sm font-700 flex items-center justify-center"
              >
                {{ idx + 1 }}
              </div>
              <div
                v-if="idx < mig.steps.length - 1"
                class="w-px flex-1 bg-gray-2 min-h-6 mt-1"
              />
            </div>
            <p class="text-sm text-gray-7 leading-relaxed m-0 pt-1">
              {{ t(step) }}
            </p>
          </div>
        </div>
      </section>

      <!-- Tips -->
      <section v-if="mig.tips" class="bg-yellow-50 border border-yellow-2 rounded-2xl p-5 sm:p-6 flex items-start gap-2.5">
        <div class="i-mdi-lightbulb-on-outline w-5 h-5 text-yellow-7 shrink-0 mt-0.5" />
        <div class="flex flex-col gap-1">
          <p class="text-sm font-700 text-gray-8 m-0">
            {{ $t("panduan.foss.migration.tipTitle") }}
          </p>
          <p class="text-sm text-gray-7 leading-relaxed m-0">
            {{ t(mig.tips) }}
          </p>
        </div>
      </section>

      <!-- Consultation -->
      <PanduanFossConsult />

      <!-- Prev / Next / Back -->
      <PanduanFossPageNav
        :prev="prev ? { label: t(prev.title), to: `/panduan/foss/migrasi/${prev.slug}` } : null"
        :next="next ? { label: t(next.title), to: `/panduan/foss/migrasi/${next.slug}` } : null"
        :back-label="$t('panduan.foss.migration.backToHub')"
        back-to="/panduan/foss/migrasi"
      />
    </div>
  </div>
</template>
