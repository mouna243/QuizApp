<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useQuizStore } from '../stores/quizStore';

const store = useQuizStore();
const currentIndex = ref(0);
const selectedAnswer = ref('');

onMounted(async () => {
  await store.fetchQuestions();
  store.startTimer();
});

const currentQuestion = computed(() => store.questions[currentIndex.value]);

const submitAnswer = () => {
  if (selectedAnswer.value === currentQuestion.value.correct_answer) {
    store.score += 20;
  }

  if (currentIndex.value < 4) {
    currentIndex.value++;
    selectedAnswer.value = '';
  } else {
    // Fin du niveau
    store.checkLevelProgression();
    currentIndex.value = 0;
  }
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
</script>

<template>
  <div class="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
    <div class="flex justify-between items-center mb-6">
      <span class="px-4 py-1 bg-blue-100 text-blue-700 rounded-full font-bold">Niveau {{ store.currentLevel }}</span>
      <span class="text-xl font-mono" :class="{ 'text-red-500': store.totalTime < 30 }">
        ⏱️ {{ formatTime(store.totalTime) }}
      </span>
    </div>

    <div v-if="currentQuestion && !store.isGameOver && !store.isGameWin">
      <h2 class="text-2xl font-semibold mb-4">{{ currentQuestion.question }}</h2>

      <div class="space-y-3">
        <div v-for="choice in currentQuestion.choices" :key="choice"
          class="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition">
          <input type="radio" :id="choice" :value="choice" v-model="selectedAnswer" class="mr-3">
          <label :for="choice" class="w-full cursor-pointer">{{ choice }}</label>
        </div>
      </div>

      <button @click="submitAnswer" :disabled="!selectedAnswer"
        class="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg font-bold disabled:bg-gray-300">
        Valider la réponse
      </button>
    </div>

    <div v-else class="text-center py-10">
      <h1 v-if="store.isGameWin" class="text-4xl font-bold text-green-600">YOU WIN !! 🎉</h1>
      <h1 v-else class="text-4xl font-bold text-red-600">GAME OVER 💀</h1>
      <p class="mt-4 text-gray-600">Score final : {{ store.score }} points</p>
      <button onclick="window.location.reload()"
        class="mt-6 px-6 py-2 bg-gray-800 text-white rounded">Recommencer</button>
    </div>
  </div>
</template>
