<template>
  <div>
    <h1>Hello NuxtWelcome</h1>
    <p>{{ count }}</p>
    <button @click="count++">click me</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
useKeyPress("ArrowUp", () => {
  count.value++;
});
</script>
