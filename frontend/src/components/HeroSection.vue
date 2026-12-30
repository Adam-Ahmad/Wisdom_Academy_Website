<script setup>
const emit = defineEmits(["open-register"]);

const stats = [
  { value: "2010", label: "Founded" },
  { value: "U8 – Senior", label: "Player Pathways" },
  { value: "CAF / Pro", label: "Guided Coaching" },
];
</script>

<template>
  <section class="hero" id="home">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="hero-orb hero-orb-one" aria-hidden="true"></div>
    <div class="hero-orb hero-orb-two" aria-hidden="true"></div>

    <div class="container position-relative">
      <div class="row align-items-center g-5">
        <div class="col-lg-7 hero-content">
          <div class="hero-badge">
            <span class="hero-badge-dot"></span>
            PLAYER DEVELOPMENT PROGRAM
          </div>

          <h1 class="hero-title">
            Build skill.<br />
            <span>Shape character.</span>
          </h1>

          <p class="hero-subtitle">
            A structured football academy helping young players grow with
            confidence, tactical discipline, and purpose — on and off the pitch.
          </p>

          <div class="hero-buttons">
            <button
              type="button"
              class="btn btn-primary btn-hero-primary"
              @click="emit('open-register')"
            >
              <span>Register to Join</span>
              <i class="fas fa-arrow-right"></i>
            </button>
            <a href="#about" class="btn btn-hero-outline">
              Explore the Academy
            </a>
          </div>

          <div class="hero-stats">
            <div class="hero-stat" v-for="stat in stats" :key="stat.label">
              <strong>{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </div>
          </div>
        </div>

        <div class="col-lg-5 hero-visual">
          <div class="hero-image-frame">
            <img
              src="/images/2players.jpg"
              alt="Wisdom Academy Football players during training"
              class="hero-img"
            />
            <div class="hero-image-overlay"></div>
            <div class="hero-stat-card">
              <div class="stat-icon">
                <i class="fas fa-futbol"></i>
              </div>
              <div>
                <strong>U10 – Senior</strong>
                <span>Structured development pathways</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 7.5rem 0 4.5rem;
  background: radial-gradient(circle at 15% 20%, #152b4d 0%, #071121 58%, #040a14 100%);
  overflow: hidden;
  color: var(--white);
}

.hero-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(circle at center, black 40%, transparent 85%);
  pointer-events: none;
}

.hero-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.hero-orb-one {
  width: 380px;
  height: 380px;
  top: -80px;
  right: 8%;
  background: rgba(245, 158, 11, 0.16);
}

.hero-orb-two {
  width: 320px;
  height: 320px;
  bottom: -90px;
  left: -60px;
  background: rgba(29, 78, 216, 0.22);
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 1rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--accent-gold-light);
  margin-bottom: 1.5rem;
}

.hero-badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.22);
}

.hero-title {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: clamp(2.5rem, 5.2vw, 4.35rem);
  line-height: 1.06;
  letter-spacing: -0.03em;
  color: var(--white);
  margin-bottom: 1.35rem;
}

.hero-title span {
  background: linear-gradient(120deg, var(--accent-gold), #fde68a);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  font-size: clamp(1rem, 1.5vw, 1.18rem);
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.78);
  max-width: 540px;
  margin-bottom: 2.1rem;
}

.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2.75rem;
}

.btn-hero-primary {
  padding: 0.95rem 2rem;
  font-size: 0.95rem;
}

.btn-hero-outline {
  padding: 0.95rem 1.85rem;
  font-size: 0.95rem;
  color: var(--white);
  border: 1.5px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(8px);
}

.btn-hero-outline:hover {
  border-color: var(--accent-gold);
  color: var(--accent-gold-light);
  background: rgba(245, 158, 11, 0.08);
  transform: translateY(-2px);
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  max-width: 520px;
}

.hero-stat strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--white);
}

.hero-stat span {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.65);
}

.hero-image-frame {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.45);
  aspect-ratio: 4 / 5;
  max-height: 540px;
  margin-left: auto;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(7, 17, 33, 0.72) 0%, transparent 50%);
}

.hero-stat-card {
  position: absolute;
  left: 1.25rem;
  right: 1.25rem;
  bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.95rem 1.15rem;
  border-radius: 16px;
  background: rgba(7, 17, 33, 0.84);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(245, 158, 11, 0.35);
}

.stat-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--accent-gold);
  color: var(--primary-navy);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  flex-shrink: 0;
}

.hero-stat-card strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 800;
  color: var(--white);
}

.hero-stat-card span {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.75);
}

@media (max-width: 991.98px) {
  .hero {
    min-height: auto;
    padding: 7rem 0 4rem;
  }

  .hero-image-frame {
    aspect-ratio: 16 / 11;
    max-height: 380px;
    margin: 0 auto;
  }
}

@media (max-width: 575.98px) {
  .hero-stats {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }

  .hero-buttons .btn {
    width: 100%;
  }
}
</style>
