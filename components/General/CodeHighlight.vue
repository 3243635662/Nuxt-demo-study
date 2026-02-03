<template>
  <code class="font-mono text-xs" :class="highlightClass">{{ content }}</code>
</template>

<script setup lang="ts">
const props = defineProps({
  content: {
    type: String,
    default: "",
  },

  highlightClass: {
    type: String,
    default: "bg-slate-100 p-2 rounded-md",
  },
});
</script>
