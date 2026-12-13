<script setup>
// Example screenshot with graceful fallback when the image is missing.
const props = defineProps({
  src: { type: String, default: "" },
  alt: { type: String, default: "" },
});

const failed = ref(false);
</script>

<template>
  <div
    class="w-full bg-gray-50 border border-gray-2 rounded-xl overflow-hidden flex items-center justify-center"
  >
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      class="w-full max-h-80 object-contain"
      loading="lazy"
      @error="failed = true"
    />
    <div v-else class="flex flex-col items-center py-8 px-6 text-center">
      <div class="i-mdi-image-off-outline w-8 h-8 text-gray-3 mb-2" />
      <p class="text-xs text-gray-4 italic m-0">{{ alt }}</p>
    </div>
  </div>
</template>
