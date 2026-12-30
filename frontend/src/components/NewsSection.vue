<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../services/api';

const news = ref([]);
const loading = ref(true);
const error = ref(null);

const fetchNews = async () => {
  try {
    loading.value = true;
    const response = await api.news.getAll({ limit: 4, page: 1 });
    news.value = response.data || [];
  } catch (err) {
    error.value = err.message || 'Failed to load news';
    console.error('News fetch error:', err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchNews();
});

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};
</script>

<template>
  <section class="section" id="news">
    <div class="container">
      <div class="text-center mb-5">
        <p class="section-eyebrow">WISDOM DISPATCH</p>
        <h2 class="section-title">Latest from the academy</h2>
        <p class="section-subtitle">News, milestones and stories from our players and coaches.</p>
      </div>

      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-warning" role="status">
          <span class="visually-hidden">Loading news...</span>
        </div>
        <p class="mt-2 text-muted">Loading latest updates...</p>
      </div>

      <div v-else-if="error" class="alert alert-warning text-center">
        <i class="fas fa-exclamation-triangle me-2"></i>
        {{ error }}
        <button class="btn btn-sm btn-outline-warning ms-3" @click="fetchNews">
          <i class="fas fa-redo me-1"></i>Retry
        </button>
      </div>

      <div v-else class="row g-4">
        <div class="col-md-6 col-lg-3" v-for="item in news" :key="item._id">
          <article class="news-card h-100">
            <div class="news-image" :style="{ background: 'linear-gradient(135deg, var(--primary-navy), var(--secondary-blue))' }">
              <span class="news-category text-uppercase">{{ item.category }}</span>
              <time class="news-date" datetime="">{{ formatDate(item.createdAt) }}</time>
            </div>
            <div class="news-content d-flex flex-column h-100">
              <h4 class="news-title">{{ item.title }}</h4>
              <p v-if="item.excerpt" class="news-excerpt text-muted flex-grow-1">{{ item.excerpt }}</p>
              <a :href="`/news/${item.slug}`" class="news-link mt-auto">
                READ MORE <i class="fas fa-arrow-right ms-1"></i>
              </a>
            </div>
          </article>
        </div>
      </div>

      <div v-if="news.length > 0" class="text-center mt-4">
        <a href="#news" class="btn btn-outline-primary-custom">
          <i class="fas fa-newspaper me-2"></i>VIEW ALL NEWS
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.news-date {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  font-weight: 600;
}

.news-excerpt {
  font-size: 0.9rem;
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.news-link {
  color: var(--secondary-blue);
  text-decoration: none;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: gap 0.3s;
}

.news-link:hover {
  gap: 1rem;
  color: var(--accent-gold);
}

.btn-outline-primary-custom {
  border: 2px solid var(--secondary-blue);
  color: var(--secondary-blue);
  background: transparent;
  padding: 0.75rem 2rem;
  border-radius: 30px;
  font-weight: 700;
  transition: all 0.3s;
}

.btn-outline-primary-custom:hover {
  background: var(--secondary-blue);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(30, 58, 138, 0.3);
}
</style>