<script setup>
import { ref, onMounted, computed } from 'vue';
import { api } from '../services/api';

const events = ref([]);
const loading = ref(true);
const error = ref(null);

const fetchEvents = async () => {
  try {
    loading.value = true;
    const response = await api.events.getAll({ limit: 3, page: 1 });
    events.value = response.data || [];
  } catch (err) {
    error.value = err.message || 'Failed to load events';
    console.error('Events fetch error:', err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchEvents();
});

const upcomingEvents = computed(() => {
  const now = new Date();
  return events.value.filter(e => new Date(e.date) >= now);
});

const formatEventDate = (dateString) => {
  const date = new Date(dateString);
  return {
    day: date.getDate(),
    month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    year: date.getFullYear(),
    full: date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  };
};

const getEventTypeIcon = (type) => {
  const icons = {
    tournament: 'fa-trophy',
    training: 'fa-futbol',
    camp: 'fa-campground',
    social: 'fa-users'
  };
  return icons[type] || 'fa-calendar';
};

const getEventTypeLabel = (type) => {
  const labels = {
    tournament: 'TOURNAMENT',
    training: 'TRAINING SESSION',
    camp: 'TRAINING CAMP',
    social: 'SOCIAL EVENT'
  };
  return labels[type] || 'EVENT';
};
</script>

<template>
  <section class="section events-section" id="events">
    <div class="container">
      <div class="text-center mb-5">
        <p class="section-eyebrow">ACADEMY CALENDAR</p>
        <h2 class="section-title">Upcoming events</h2>
        <p class="section-subtitle">Training, tournaments and community events to get involved in.</p>
      </div>

      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-warning" role="status">
          <span class="visually-hidden">Loading events...</span>
        </div>
        <p class="mt-2 text-muted">Loading upcoming events...</p>
      </div>

      <div v-else-if="error" class="alert alert-warning text-center">
        <i class="fas fa-exclamation-triangle me-2"></i>
        {{ error }}
        <button class="btn btn-sm btn-outline-warning ms-3" @click="fetchEvents">
          <i class="fas fa-redo me-1"></i>Retry
        </button>
      </div>

      <div v-else-if="upcomingEvents.length === 0" class="text-center py-5">
        <i class="fas fa-calendar-times fa-3x text-muted mb-3"></i>
        <h4 class="text-muted">No upcoming events</h4>
        <p class="text-muted">Check back soon for new events!</p>
      </div>

      <div v-else class="row g-4">
        <div class="col-md-6 col-lg-4" v-for="event in upcomingEvents" :key="event._id">
          <article class="event-card h-100">
            <div class="event-image-wrapper">
              <div v-if="event.image" class="event-image" :style="{ backgroundImage: `url(${event.image})` }"></div>
              <div v-else class="event-image" style="background: linear-gradient(135deg, var(--primary-navy), var(--secondary-blue))"></div>

              <div class="event-date-badge">
                <span class="event-day">{{ formatEventDate(event.date).day }}</span>
                <span class="event-month">{{ formatEventDate(event.date).month }}</span>
              </div>

              <span class="event-type-badge" :title="getEventTypeLabel(event.type)">
                <i :class="['fas', getEventTypeIcon(event.type)]"></i>
              </span>
            </div>

            <div class="event-content d-flex flex-column h-100">
              <div class="event-meta">
                <span class="event-type text-uppercase">{{ getEventTypeLabel(event.type) }}</span>
                <span class="event-location" v-if="event.location">
                  <i class="fas fa-map-marker-alt me-1"></i>{{ event.location }}
                </span>
              </div>

              <h4 class="event-title">{{ event.title }}</h4>

              <p v-if="event.description" class="event-description text-muted flex-grow-1">
                {{ event.description }}
              </p>

              <div class="event-footer">
                <a :href="`/events/${event._id}`" class="btn btn-event-detail">
                  <i class="fas fa-info-circle me-1"></i>DETAILS
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div v-if="upcomingEvents.length > 0" class="text-center mt-4">
        <a href="#events" class="btn btn-outline-primary-custom">
          <i class="fas fa-calendar-alt me-2"></i>VIEW ALL EVENTS
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.events-section {
  background: linear-gradient(135deg, var(--light-gray) 0%, #e2e8f0 100%);
}

.event-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.event-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.event-image-wrapper {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.event-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform 0.5s ease;
}

.event-card:hover .event-image {
  transform: scale(1.05);
}

.event-date-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background: var(--accent-gold);
  color: var(--primary-navy);
  border-radius: 12px;
  padding: 0.5rem 0.75rem;
  text-align: center;
  min-width: 60px;
  box-shadow: 0 4px 15px rgba(245, 158, 11, 0.3);
}

.event-day {
  display: block;
  font-family: "Montserrat", sans-serif;
  font-weight: 900;
  font-size: 1.5rem;
  line-height: 1;
}

.event-month {
  display: block;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.event-type-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(10, 22, 40, 0.9);
  color: var(--accent-gold);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  backdrop-filter: blur(10px);
}

.event-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.event-meta {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 0.75rem;
}

.event-type {
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  font-size: 0.7rem;
  color: var(--accent-gold);
  letter-spacing: 1px;
}

.event-location {
  font-size: 0.8rem;
  color: var(--text-light);
  display: flex;
  align-items: center;
}

.event-title {
  font-family: "Montserrat", sans-serif;
  font-weight: 800;
  color: var(--primary-navy);
  font-size: 1.15rem;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.event-description {
  font-size: 0.9rem;
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.event-footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.btn-event-detail {
  background: transparent;
  color: var(--secondary-blue);
  border: 2px solid var(--secondary-blue);
  border-radius: 25px;
  padding: 0.5rem 1.5rem;
  font-weight: 700;
  font-size: 0.85rem;
  width: 100%;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-event-detail:hover {
  background: var(--secondary-blue);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(30, 58, 138, 0.3);
}
</style>