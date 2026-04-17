<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

// --- ÉTAT DU QUIZ ---
const questions = ref<any[]>([])
const currentIndex = ref(0)
const score = ref(0)
const loading = ref(true)
const gameFinished = ref(false)

// --- RÉCUPÉRATION DES DONNÉES ---
onMounted(async () => {
  try {
    const response = await axios.get('/data/questions.json')
    questions.value = response.data
    loading.value = false
  } catch (error) {
    console.error("Erreur lors du chargement du JSON :", error)
  }
})

// --- LOGIQUE DE RÉPONSE ---
const handleAnswer = (choice: string) => {
  const currentQ = questions.value[currentIndex.value]

  if (choice === currentQ.correct_answer) {
    score.value += 20
  }

  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
  } else {
    gameFinished.value = true
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">

    <div v-if="loading" class="text-xl font-bold">Chargement du quiz...</div>

    <div v-else-if="!gameFinished" class="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
      <div class="mb-4 text-sm font-bold text-indigo-600">
        Question {{ currentIndex + 1 }} / {{ questions.length }}
      </div>

      <h2 class="text-xl font-bold mb-6 text-gray-800">
        {{ questions[currentIndex].question }}
      </h2>

      <div class="space-y-3">
        <button
          v-for="choice in questions[currentIndex].choices"
          :key="choice"
          @click="handleAnswer(choice)"
          class="w-full text-left p-4 border-2 border-gray-100 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all font-medium"
        >
          {{ choice }}
        </button>
      </div>
    </div>

    <div v-else class="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Quiz Terminé !</h1>
      <p class="text-gray-600 mb-6">Ton score final est de :</p>
      <div class="text-5xl font-black text-indigo-600 mb-6">{{ score }} pts</div>
      <button
        onclick="window.location.reload()"
        class="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition"
      >
        Recommencer
      </button>
    </div>

  </div>
</template>

<style>
/* Si Tailwind n'est pas encore bien configuré, voici un peu de style de secours */
body { font-family: sans-serif; margin: 0; }
</style>
