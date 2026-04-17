import { defineStore } from 'pinia';
import axios from 'axios';

export const useQuizStore = defineStore('quiz', {
  state: () => ({
    questions: [] as any[],
    currentLevel: 1,
    score: 0,
    totalTime: 300, // 5 minutes en secondes
    timer: null as any,
    isGameOver: false,
    isGameWin: false,
  }),

  actions: {
    async fetchQuestions() {
      const response = await axios.get('/data/questions.json');
      // On filtre les questions selon le niveau actuel
      this.questions = response.data.filter((q: any) => q.level === this.currentLevel);
    },

    startTimer() {
      this.timer = setInterval(() => {
        if (this.totalTime > 0) {
          this.totalTime--;
        } else {
          this.endGame(false);
        }
      }, 1000);
    },

    checkLevelProgression() {
      const thresholds = { 1: 40, 2: 60, 3: 80 };
      const currentThreshold = (thresholds as any)[this.currentLevel];

      if (this.score >= currentThreshold) {
        if (this.currentLevel < 3) {
          this.currentLevel++;
          this.fetchQuestions(); // Charger les questions du niveau suivant
        } else {
          this.endGame(true); // Gagné !
        }
      } else {
        this.endGame(false); // Perdu, score insuffisant
      }
    },

    endGame(win: boolean) {
      clearInterval(this.timer);
      if (win) this.isGameWin = true;
      else this.isGameOver = true;
    }
  }
});
