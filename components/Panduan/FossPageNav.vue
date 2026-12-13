<script setup>
// Prev/Next navigation bar for FOSS guide detail pages.
// Props: prev = { label, to } | null, next = { label, to } | null,
//        backLabel, backTo - centered "back to hub" link.
const props = defineProps({
  prev: { type: Object, default: null },
  next: { type: Object, default: null },
  backLabel: { type: String, default: "" },
  backTo: { type: String, default: "" },
});
</script>

<template>
  <div class="flex flex-col gap-3">
    <div
      class="flex justify-between gap-3 flex-wrap"
      :class="{ 'justify-center': !prev && !next }"
    >
      <NuxtLink
        v-if="prev"
        :to="prev.to"
        class="btn bg-white border border-gray-2 text-gray-6 text-sm py-1.5 px-4 inline-flex items-center gap-1.5 no-underline transition-all-200 hover:border-unpad hover:text-unpad max-w-[45%]"
      >
        <div class="i-mdi-arrow-left w-4 h-4 shrink-0" />
        <span class="truncate">{{ prev.label }}</span>
      </NuxtLink>
      <span v-else />

      <NuxtLink
        v-if="next"
        :to="next.to"
        class="btn bg-white border border-gray-2 text-gray-6 text-sm py-1.5 px-4 inline-flex items-center gap-1.5 no-underline transition-all-200 hover:border-unpad hover:text-unpad max-w-[45%]"
      >
        <span class="truncate">{{ next.label }}</span>
        <div class="i-mdi-arrow-right w-4 h-4 shrink-0" />
      </NuxtLink>
      <span v-else />
    </div>

    <div v-if="backTo" class="text-center">
      <NuxtLink
        :to="backTo"
        class="btn bg-unpad text-white text-sm py-1.5 px-5 inline-flex items-center gap-1.5"
      >
        <div class="i-mdi-arrow-left w-4 h-4" />
        {{ backLabel }}
      </NuxtLink>
    </div>
  </div>
</template>
