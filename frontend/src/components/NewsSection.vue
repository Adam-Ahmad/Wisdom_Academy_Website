<script setup>
import { ref, computed, onMounted } from "vue";
import { api } from "../services/api";

const news = ref([]);
const loading = ref(true);
const error = ref(null);
const selectedCategory = ref("all");
const activeArticle = ref(null);

const categories = [
  { key: "all", label: "All" },
  { key: "academy", label: "Academy" },
  { key: "match", label: "Match" },
  { key: "announcement", label: "Announcement" },
  { key: "press", label: "Press" },
];

const fetchNews = async () => {
  try {
    loading.value = true;
    error.value = null;
    const response = await api.news.getAll({ limit: 8, page: 1 });
    news.value = response.data || [];
  } catch (err) {
    error.value = err.message || "Unable to load academy news right now.";
  } finally {
    loading.value = false;
  }
};

const filteredNews = computed(() => {
  if (selectedCategory.value === "all") return news.value.slice(0, 4);
  return news.value
    .filter((item) => item.category === selectedCategory.value)
    .slice(0, 4);
});

const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const openArticle = (article) => {
  activeArticle.value = article;
};

const closeArticle = () => {
  activeArticle.value = null;
};

onMounted(fetchNews);
</script>

<template>
  <section class="section news-section" id="news">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">WISDOM DISPATCH</span>
        <h2 class="section-title">Latest from the academy</h2>
        <p class="section-subtitle">
          Match reports, player milestones, and stories from our coaching staff.
        </p>
      </div>

      <!-- Category Filter -->
      <div class="filter-pills mb-4" role="tablist" aria-label="Filter news by category">
        <button
          v-for="cat in categories"
          :key="cat.key"
          type="button"
          class="filter-pill"
          :class="{ active: selectedCategory === cat.key }"
          @click="selectedCategory = cat.key"
        >
          {{ cat.label }}
        </button>
      </div>

      <div v-if="loading" class="text-center py-5">
        <div class="spinner text-warning mb-2" style="width: 2rem; height: 2rem"></div>
        <p class="text-muted mb-0">Loading latest updates...</p>
      </div>

      <div v-else-if="error" class="empty-state">
        <i class="fas fa-newspaper empty-icon"></i>
        <h4>News feed unavailable</h4>
        <p>{{ error }}</p>
        <button type="button" class="btn btn-outline-academy" @click="fetchNews">
          <i class="fas fa-redo"></i>
          <span>Try Again</span>
        </button>
      </div>

      <div v-else-if="filteredNews.length === 0" class="empty-state">
        <i class="fas fa-newspaper empty-icon"></i>
        <h4>No articles yet</h4>
        <p>Check back soon for the latest academy stories and match dispatches.</p>
      </div>

      <div v-else class="row g-4">
        <div
          class="col-md-6 col-lg-3"
          v-for="item in filteredNews"
          :key="item.id || item.slug"
        >
          <article class="news-card h-100">
            <div
              class="news-image"
              :style="
                item.featuredImage
                  ? { backgroundImage: `url(${item.featuredImage})` }
                  : {}
              "
            >
              <span class="news-category">{{ item.category || "academy" }}</span>
              <time class="news-date">
                {{ formatDate(item.publishDate || item.createdAt) }}
              </time>
            </div>
            <div class="news-content">
              <h3 class="news-title">{{ item.title }}</h3>
              <p v-if="item.excerpt" class="news-excerpt">
                {{ item.excerpt }}
              </p>
              <button
                type="button"
                class="news-link"
                @click="openArticle(item)"
              >
                <span>Read More</span>
                <i class="fas fa-arrow-right"></i>
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Article Reader Modal -->
    <div
      v-if="activeArticle"
      class="waf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="activeArticle.title"
      @click.self="closeArticle"
    >
      <div class="waf-modal">
        <div class="waf-modal-header">
          <span class="news-category static-badge">
            {{ activeArticle.category || "academy" }}
          </span>
          <button
            type="button"
            class="waf-modal-close"
            aria-label="Close article"
            @click="closeArticle"
          >
            <i class="fas fa-times"></i>
          </button>
        </div>
        <h3 class="waf-modal-title">{{ activeArticle.title }}</h3>
        <p class="waf-modal-date">
          <i class="far fa-calendar-alt me-2"></i>
          {{ formatDate(activeArticle.publishDate || activeArticle.createdAt) }}
        </p>
        <div class="waf-modal-body">
          <p class="mb-0" style="white-space: pre-line">
            {{ activeArticle.content || activeArticle.excerpt }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.news-section {
  background: var(--surface-primary);
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.filter-pill {
  padding: 0.48rem 1.1rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-medium);
  background: var(--white);
  color: var(--text-secondary);
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-pill:hover {
  border-color: var(--accent-gold);
  color: var(--primary-navy);
}

.filter-pill.active {
  background: var(--primary-navy);
  border-color: var(--primary-navy);
  color: var(--accent-gold);
}

.news-card {
  background: var(--white);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.news-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

.news-image {
  position: relative;
  height: 175px;
  background: linear-gradient(135deg, var(--primary-navy), var(--secondary-blue-dark));
  background-size: cover;
  background-position: center;
}

.news-category {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  background: var(--accent-gold);
  color: var(--primary-navy);
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-full);
}

.news-category.static-badge {
  position: static;
}

.news-date {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  background: rgba(7, 17, 33, 0.78);
  backdrop-filter: blur(6px);
  color: var(--white);
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-full);
  font-size: 0.7rem;
  font-weight: 600;
}

.news-content {
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.news-title {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--primary-navy);
  line-height: 1.35;
  margin-bottom: 0.6rem;
}

.news-excerpt {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.15rem;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-link {
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--secondary-blue-dark);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  cursor: pointer;
  transition: color var(--transition-fast), gap var(--transition-fast);
}

.news-link:hover {
  color: var(--accent-gold-dark);
  gap: 0.75rem;
}

.empty-state {
  text-align: center;
  padding: 3.5rem 1.5rem;
  background: var(--surface-secondary);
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
  max-width: 680px;
  width: 100%;
  max-height: 85vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: var(--shadow-xl);
}

.waf-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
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
  font-size: 1.5rem;
  font-weight: 900;
  margin-bottom: 0.4rem;
}

.waf-modal-date {
  font-size: 0.85rem;
  color: var(--text-light);
  margin-bottom: 1.25rem;
}

.waf-modal-body {
  color: var(--text-secondary);
  line-height: 1.75;
  font-size: 0.98rem;
}
</style>
