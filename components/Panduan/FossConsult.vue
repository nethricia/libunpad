<script setup>
import { fossConsult } from "~/data/foss/beyond";

const { locale } = useI18n();

const consult = fossConsult;
const primaryEmail = consult.emails.find((e) => e.primary);
const secondaryEmails = consult.emails.filter((e) => !e.primary);
const photoFailed = ref(false);
</script>

<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-2 overflow-hidden">
    <!-- Header strip -->
    <div class="bg-gradient-to-br from-unpad to-kandaga px-5 sm:px-6 py-4 flex items-center gap-3">
      <div class="i-mdi-account-tie-voice-outline w-5 h-5 text-white shrink-0" />
      <h2 class="text-base font-700 text-white m-0">
        {{ $t("panduan.foss.consult.title") }}
      </h2>
    </div>

    <!-- Body -->
    <div class="p-5 sm:p-6 flex flex-col gap-5">
      <p class="text-sm text-gray-7 leading-relaxed m-0">
        {{ consult.message[locale] || consult.message.id }}
      </p>

      <!-- Profile row -->
      <div class="flex flex-col sm:flex-row gap-4 items-start">
        <div
          v-if="photoFailed"
          class="w-20 h-20 rounded-full bg-gradient-to-br from-unpad to-kandaga flex items-center justify-center shrink-0 border-2 border-unpad/30"
        >
          <span class="text-white text-2xl font-800">C</span>
        </div>
        <img
          v-else
          :src="consult.photo"
          :alt="consult.name"
          class="w-20 h-20 rounded-full object-cover border-2 border-unpad/30 shrink-0 bg-gray-1"
          @error="photoFailed = true"
        />
        <div class="flex flex-col gap-2 min-w-0">
          <h3 class="text-xl font-700 text-gray-8 m-0 leading-snug">
            {{ consult.name }}
          </h3>
          <p class="text-sm font-600 text-unpad m-0">
            {{ consult.role[locale] || consult.role.id }}
          </p>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mt-2">
            <div class="flex flex-col gap-0.5">
              <dt class="text-xs text-gray-4 uppercase tracking-wide flex items-center gap-1.5">
                <div class="i-mdi-map-marker-outline w-3.5 h-3.5" />
                {{ $t("panduan.foss.consult.office") }}
              </dt>
              <dd class="text-sm font-600 text-gray-8 m-0">
                {{ consult.office[locale] || consult.office.id }}
              </dd>
            </div>
            <div class="flex flex-col gap-0.5">
              <dt class="text-xs text-gray-4 uppercase tracking-wide flex items-center gap-1.5">
                <div class="i-mdi-email-outline w-3.5 h-3.5" />
                {{ $t("panduan.foss.consult.email") }}
              </dt>
              <dd class="text-sm font-600 text-gray-8 m-0 flex flex-col">
                <a :href="`mailto:${primaryEmail.address}`" class="text-unpad hover:underline no-underline">
                  {{ primaryEmail.address }}
                </a>
                <a
                  v-for="email in secondaryEmails"
                  :key="email.address"
                  :href="`mailto:${email.address}`"
                  class="text-gray-6 text-xs hover:underline no-underline mt-0.5"
                >
                  {{ email.address }}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- CTA -->
      <div class="flex flex-col sm:flex-row gap-2">
        <NuxtLink
          :to="consult.contactUrl"
          class="btn bg-unpad text-white hover:opacity-90 text-sm py-1.5 px-5 inline-flex items-center gap-2 justify-center"
        >
          <div class="i-mdi-email-edit-outline w-4 h-4" />
          {{ $t("panduan.foss.consult.ctaForm") }}
        </NuxtLink>
        <a
          :href="`mailto:${primaryEmail.address}`"
          class="btn bg-gray-2 text-gray-6 text-sm py-1.5 px-5 inline-flex items-center gap-2 justify-center"
        >
          <div class="i-mdi-email-outline w-4 h-4" />
          {{ $t("panduan.foss.consult.ctaEmail") }}
        </a>
      </div>
    </div>
  </div>
</template>
