<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function startQuiz() {
  router.push('/quiz')
}
</script>

<template>
  <div>
    <h1>Quiz App</h1>
    <button @click="startQuiz">Start</button>
  </div>
</template>
