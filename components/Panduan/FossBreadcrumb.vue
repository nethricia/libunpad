<script setup>
// Breadcrumb navigation for FOSS guide pages.
// Props: items = [{ label, to? }] - rendered right-aligned after the hero.
const props = defineProps({
  items: { type: Array, default: () => [] },
});
</script>

<template>
  <nav
    aria-label="Breadcrumb"
    class="max-w-7xl ma px-4 pt-4 flex flex-wrap items-center gap-1 text-xs text-gray-5"
  >
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-1 text-gray-5 no-underline hover:text-unpad transition-all-200"
    >
      <div class="i-mdi-home-outline w-3.5 h-3.5" />
      <span class="hidden sm:inline">Kandaga</span>
    </NuxtLink>
    <template v-for="(item, idx) in items" :key="idx">
      <div class="i-mdi-chevron-right w-3.5 h-3.5 text-gray-3 shrink-0" />
      <NuxtLink
        v-if="item.to && idx < items.length - 1"
        :to="item.to"
        class="text-gray-5 no-underline hover:text-unpad transition-all-200"
      >
        {{ item.label }}
      </NuxtLink>
      <span v-else class="text-gray-7 font-600">{{ item.label }}</span>
    </template>
  </nav>
</template>
