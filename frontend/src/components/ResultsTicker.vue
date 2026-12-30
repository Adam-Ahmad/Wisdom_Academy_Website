<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { api } from '../services/api';

const results = ref([
  "LATEST RESULTS",
  "W.A.F 3-0 - TOTTENHAM",
  "W.A.F 1-1 - ARSENAL FC",
  "W.A.F 2-0 - SOUTH UNITED",
  "W.A.F 4-2 - PREMIER XI",
  "W.A.F 3-0 - TOTTENHAM",
  "W.A.F 1-1 - ARSENAL FC",
]);

const customResults = ref([]);
const loading = ref(false);
let animationId = null;
let tickerElement = null;

const allResults = computed(() => [...customResults.value, ...results.value]);

const fetchCustomResults = async () => {
  try {
    loading.value = true;
    // Could fetch from a future matches/results endpoint
    // const response = await api.matches.getResults({ limit: 5 });
    // customResults.value = response.data.map(m => `${m.homeTeam} ${m.homeScore}-${m.awayScore} ${m.awayTeam}`);
  } catch (err) {
    console.error('Failed to fetch results:', err);
  } finally {
    loading.value = false;
  }
};

const startAnimation = () => {
  tickerElement = document.querySelector('.ticker-wrapper');
  if (tickerElement) {
    animate();
  }
};

const animate = () => {
  if (!tickerElement) return;
  // CSS animation handles this now
};

onMounted(() => {
  fetchCustomResults();
  startAnimation();
});

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId);
  }
});
</script>

<template>
  <div class="results-ticker" aria-label="Latest match results">
    <div class="ticker-wrapper" :style="{ animationDuration: allResults.length * 3 + 's' }">
      <div class="ticker-item" v-for="(result, index) in allResults" :key="index">
        <i class="fas fa-futbol me-2" aria-hidden="true"></i>{{ result }}
      </div>
      <!-- Duplicate for seamless loop -->
      <div class="ticker-item" v-for="(result, index) in allResults" :key="`dup-${index}`">
        <i class="fas fa-futbol me-2" aria-hidden="true"></i>{{ result }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.results-ticker {
  background: var(--primary-navy);
  padding: 0.75rem 0;
  overflow: hidden;
  position: relative;
  border-top: 1px solid rgba(245, 158, 11, 0.2);
  border-bottom: 1px solid rgba(245, 158, 11, 0.2);
}

.results-ticker::before,
.results-ticker::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100px;
  z-index: 1;
  pointer-events: none;
}

.results-ticker::before {
  left: 0;
  background: linear-gradient(to right, var(--primary-navy), transparent);
}

.results-ticker::after {
  right: 0;
  background: linear-gradient(to left, var(--primary-navy), transparent);
}

.ticker-wrapper {
  display: flex;
  animation: scroll linear infinite;
  will-change: transform;
}

.ticker-item {
  flex-shrink: 0;
  padding: 0 2rem;
  font-weight: 700;
  color: var(--accent-gold);
  white-space: nowrap;
  font-family: "Montserrat", sans-serif;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
}

@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* Pause on hover for accessibility */
.results-ticker:hover .ticker-wrapper {
  animation-play-state: paused;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .ticker-wrapper {
    animation: none;
  }
}
</style>