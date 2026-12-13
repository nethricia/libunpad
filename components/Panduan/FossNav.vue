<script setup>
// Pill navigation for the FOSS guide section, shown overlapping the hero.
// Props: active - key of the current page ("intro", "catalog", "migrasi",
//        "cost", "beyond", "adoption").
const props = defineProps({
  active: { type: String, default: "" },
});

const items = [
  { key: "intro", to: "/panduan/software", icon: "i-mdi-lightbulb-on-outline", labelKey: "panduan.foss.nav.intro" },
  { key: "catalog", to: "/panduan/foss", icon: "i-mdi-apps", labelKey: "panduan.foss.nav.catalog" },
  { key: "migrasi", to: "/panduan/foss/migrasi", icon: "i-mdi-swap-horizontal-circle-outline", labelKey: "panduan.foss.nav.migrasi" },
  { key: "cost", to: "/panduan/foss/perbandingan-biaya", icon: "i-mdi-compare-horizontal", labelKey: "panduan.foss.nav.cost" },
  { key: "beyond", to: "/panduan/foss/alternatif-gratis", icon: "i-mdi-cloud-lock-outline", labelKey: "panduan.foss.nav.beyond" },
  { key: "os", to: "/panduan/software/os", icon: "i-mdi-laptop", labelKey: "panduan.foss.nav.os" },
  { key: "adoption", to: "/panduan/foss/adopsi-fakultas", icon: "i-mdi-domain", labelKey: "panduan.foss.nav.adoption" },
];
</script>

<template>
  <div class="max-w-5xl ma px-4 -mt-8 relative z-10">
    <nav
      aria-label="FOSS Guide"
      class="bg-white rounded-2xl shadow-lg p-2 flex flex-wrap justify-center gap-1"
    >
      <NuxtLink
        v-for="item in items"
        :key="item.key"
        :to="item.to"
        class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-600 px-3 py-1.5 rounded-full no-underline transition-all-200"
        :class="
          active === item.key
            ? 'bg-unpad text-white'
            : 'text-gray-6 hover:bg-gray-50 hover:text-unpad'
        "
      >
        <div :class="item.icon" class="w-4 h-4 shrink-0" />
        {{ $t(item.labelKey) }}
      </NuxtLink>
    </nav>
  </div>
</template>
