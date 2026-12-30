<script setup>
import { ref, onMounted, computed } from "vue";
import { api } from "../services/api";

const events = ref([]);
const loading = ref(true);
const error = ref(null);
const activeEvent = ref(null);

const fetchEvents = async () => {
  try {
    loading.value = true;
    error.value = null;
    const response = await api.events.getAll({ limit: 6, page: 1 });
    events.value = response.data || [];
  } catch (err) {
    error.value = err.message || "Unable to load upcoming events right now.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchEvents);

const upcomingEvents = computed(() => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return events.value.filter((e) => new Date(e.date) >= today).slice(0, 3);
});

const formatEventDate = (dateString) => {
  const date = new Date(dateString);
  return {
    day: date.getDate(),
    month: date.toLocaleString("en-US", { month: "short" }).toUpperCase(),
    full: date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };
};

const getEventTypeIcon = (type) => {
  const icons = {
    tournament: "fa-trophy",
    training: "fa-futbol",
    camp: "fa-campground",
    social: "fa-users",
  };
  return icons[type] || "fa-calendar";
};

const getEventTypeLabel = (type) => {
  const labels = {
    tournament: "Tournament",
    training: "Training Session",
    camp: "Training Camp",
    social: "Community Event",
  };
  return labels[type] || "Academy Event";
};
</script>

<template>
  <section class="section events-section" id="events">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">ACADEMY CALENDAR</span>
        <h2 class="section-title">Upcoming events</h2>
        <p class="section-subtitle">
          Training camps, tournaments, and community showcases you can be part of.
        </p>
      </div>

      <div v-if="loading" class="text-center py-5">
        <div class="spinner text-warning mb-2" style="width: 2rem; height: 2rem"></div>
        <p class="text-muted mb-0">Loading upcoming events...</p>
      </div>

      <div v-else-if="error" class="empty-state">
        <i class="fas fa-calendar-alt empty-icon"></i>
        <h4>Calendar unavailable</h4>
        <p>{{ error }}</p>
        <button type="button" class="btn btn-outline-academy" @click="fetchEvents">
          <i class="fas fa-redo"></i>
          <span>Try Again</span>
        </button>
      </div>

      <div v-else-if="upcomingEvents.length === 0" class="empty-state">
        <i class="fas fa-calendar-check empty-icon"></i>
        <h4>No upcoming events scheduled</h4>
        <p>Check back soon for new tournaments, trials, and training camps.</p>
      </div>

      <div v-else class="row g-4">
        <div
          class="col-md-6 col-lg-4"
          v-for="event in upcomingEvents"
          :key="event.id"
        >
          <article class="event-card h-100">
            <div class="event-image-wrapper">
              <div
                class="event-image"
                :style="
                  event.image
                    ? { backgroundImage: `url(${event.image})` }
                    : {}
                "
              ></div>

              <div class="event-date-badge">
                <span class="event-day">{{ formatEventDate(event.date).day }}</span>
                <span class="event-month">{{ formatEventDate(event.date).month }}</span>
              </div>

              <span
                class="event-type-badge"
                :title="getEventTypeLabel(event.type)"
              >
                <i :class="['fas', getEventTypeIcon(event.type)]"></i>
              </span>
            </div>

            <div class="event-content">
              <div class="event-meta">
                <span class="event-type">{{ getEventTypeLabel(event.type) }}</span>
                <span class="event-location" v-if="event.location">
                  <i class="fas fa-map-marker-alt me-1"></i>{{ event.location }}
                </span>
              </div>

              <h3 class="event-title">{{ event.title }}</h3>

              <p v-if="event.description" class="event-description">
                {{ event.description }}
              </p>

              <div class="event-footer">
                <button
                  type="button"
                  class="btn btn-outline-academy w-100"
                  @click="activeEvent = event"
                >
                  <i class="fas fa-info-circle"></i>
                  <span>View Details</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Event Details Modal -->
    <div
      v-if="activeEvent"
      class="waf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="activeEvent.title"
      @click.self="activeEvent = null"
    >
      <div class="waf-modal">
        <div class="waf-modal-header">
          <span class="event-type-pill">
            <i :class="['fas', getEventTypeIcon(activeEvent.type), 'me-1']"></i>
            {{ getEventTypeLabel(activeEvent.type) }}
          </span>
          <button
            type="button"
            class="waf-modal-close"
            aria-label="Close event details"
            @click="activeEvent = null"
          >
            <i class="fas fa-times"></i>
          </button>
        </div>
        <h3 class="waf-modal-title">{{ activeEvent.title }}</h3>
        <div class="waf-modal-meta">
          <span>
            <i class="far fa-calendar-alt me-1"></i>
            {{ formatEventDate(activeEvent.date).full }}
          </span>
          <span v-if="activeEvent.location">
            <i class="fas fa-map-marker-alt me-1"></i>
            {{ activeEvent.location }}
          </span>
        </div>
        <p class="waf-modal-body mb-4">
          {{ activeEvent.description || "More details will be shared with registered participants." }}
        </p>
        <RouterLink to="/join" class="btn btn-primary w-100 py-3" @click="activeEvent = null">
          <span>Register for Academy</span>
          <i class="fas fa-arrow-right"></i>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.events-section {
  background: var(--surface-secondary);
  border-top: 1px solid var(--border-light);
}

.event-card {
  background: var(--white);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  display: flex;
  flex-direction: column;
}

.event-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

.event-image-wrapper {
  position: relative;
  height: 205px;
  overflow: hidden;
}

.event-image {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--primary-navy), var(--secondary-blue-dark));
  background-size: cover;
  background-position: center;
  transition: transform 0.5s ease;
}

.event-card:hover .event-image {
  transform: scale(1.05);
}

.event-date-badge {
  position: absolute;
  top: 0.95rem;
  left: 0.95rem;
  background: var(--accent-gold);
  color: var(--primary-navy);
  border-radius: 12px;
  padding: 0.45rem 0.7rem;
  text-align: center;
  min-width: 54px;
  box-shadow: var(--shadow-gold);
}

.event-day {
  display: block;
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.35rem;
  line-height: 1;
}

.event-month {
  display: block;
  font-family: var(--font-display);
  font-size: 0.64rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.event-type-badge {
  position: absolute;
  top: 0.95rem;
  right: 0.95rem;
  background: rgba(7, 17, 33, 0.86);
  color: var(--accent-gold);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  backdrop-filter: blur(8px);
}

.event-content {
  padding: 1.45rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.event-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.4rem;
  margin-bottom: 0.65rem;
}

.event-type {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-gold-dark);
}

.event-location {
  font-size: 0.78rem;
  color: var(--text-light);
}

.event-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--primary-navy);
  margin-bottom: 0.6rem;
  line-height: 1.35;
}

.event-description {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.25rem;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.event-footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--border-light);
}

.empty-state {
  text-align: center;
  padding: 3.5rem 1.5rem;
  background: var(--white);
  border: 1px dashed var(--border-medium);
  border-radius: var(--radius-xl);
  max-width: 520px;
  margin: 0 auto;
}

.empty-icon {
  font-size: 2.5rem;
  color: var(--gray-400);
  margin-bottom: 1rem;
}

.empty-state h4 {
  font-size: 1.15rem;
  margin-bottom: 0.45rem;
}

.empty-state p {
  color: var(--text-secondary);
  font-size: 0.92rem;
  margin-bottom: 1.25rem;
}

/* Modal */
.waf-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(7, 17, 33, 0.72);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  z-index: 1050;
}

.waf-modal {
  background: var(--white);
  border-radius: var(--radius-2xl);
  max-width: 600px;
  width: 100%;
  padding: 2rem;
  box-shadow: var(--shadow-xl);
}

.waf-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.event-type-pill {
  background: var(--accent-gold-soft);
  color: var(--accent-gold-dark);
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-full);
}

.waf-modal-close {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--border-light);
  background: var(--surface-secondary);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.waf-modal-title {
  font-size: 1.45rem;
  font-weight: 900;
  margin-bottom: 0.65rem;
}

.waf-modal-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.86rem;
  color: var(--text-light);
  margin-bottom: 1.25rem;
}

.waf-modal-body {
  color: var(--text-secondary);
  line-height: 1.7;
  font-size: 0.96rem;
}
</style>
