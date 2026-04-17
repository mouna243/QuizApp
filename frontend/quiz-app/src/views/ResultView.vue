<template>
  <div>
    <h1>Result</h1>
    <p>Your Score: {{ score }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const score = ref<number>(0)
</script>
