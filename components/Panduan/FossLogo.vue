<script setup>
// Fallback wrapper for FOSS tool logos: shows the tool's MDI icon while the
// logo image is missing or fails to load.
const props = defineProps({
  src: { type: String, default: "" },
  fallbackIcon: { type: String, default: "i-mdi-application-cog-outline" },
  alt: { type: String, default: "" },
  sizeClass: { type: String, default: "w-10 h-10" },
});

const failed = ref(false);
const missing = computed(() => !props.src);
const showFallback = computed(() => failed.value || missing.value);
</script>

<template>
  <div
    class="flex items-center justify-center rounded-lg bg-gray-1 shrink-0 overflow-hidden"
    :class="sizeClass"
  >
    <img
      v-if="!showFallback"
      :src="src"
      :alt="alt"
      class="w-full h-full object-contain"
      @error="failed = true"
    />
    <div v-else :class="fallbackIcon" class="w-1/2 h-1/2 text-unpad" />
  </div>
</template>
