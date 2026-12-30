<script setup>
const values = [
  {
    title: "Excellence",
    desc: "Striving for high standards in training, academics, and personal growth.",
  },
  {
    title: "Discipline",
    desc: "Upholding commitment, punctuality, and accountability every day.",
  },
  {
    title: "Teamwork",
    desc: "Supporting teammates and valuing collective progress over ego.",
  },
  {
    title: "Respect",
    desc: "Treating teammates, opponents, officials, and community with dignity.",
  },
  {
    title: "Integrity",
    desc: "Acting honestly and responsibly both on and off the pitch.",
  },
  {
    title: "Leadership",
    desc: "Encouraging initiative and positive influence within the community.",
  },
  {
    title: "Sportsmanship",
    desc: "Competing fairly and showing character in both victory and defeat.",
  },
];
</script>

<template>
  <section class="section about-section" id="about">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">WHO WE ARE</span>
        <h2 class="section-title">Football with a purpose</h2>
        <p class="section-subtitle">
          We develop capable players and grounded people through a clear,
          supportive coaching system.
        </p>
      </div>

      <div class="row g-4">
        <!-- Mission -->
        <div class="col-lg-4">
          <article class="info-card h-100">
            <div
              class="info-card-image"
              style="background-image: url(/images/flag.jpg)"
            >
              <div class="info-card-overlay"></div>
              <div class="info-card-icon">
                <i class="fas fa-bullseye"></i>
              </div>
            </div>
            <div class="info-card-content">
              <h3 class="info-card-title">Our Mission</h3>
              <p class="info-card-text">
                The mission of Wisdom Academy Football is to provide a
                supportive and challenging environment where player-athletes can
                develop their skills, build character, and achieve academic
                success. We foster a culture of excellence, sportsmanship, and
                community engagement, inspiring players to lead on and off the
                field.
              </p>
            </div>
          </article>
        </div>

        <!-- Vision -->
        <div class="col-lg-4">
          <article class="info-card h-100">
            <div
              class="info-card-image"
              style="background-image: url(/images/coaching.jpg)"
            >
              <div class="info-card-overlay"></div>
              <div class="info-card-icon">
                <i class="fas fa-eye"></i>
              </div>
            </div>
            <div class="info-card-content">
              <h3 class="info-card-title">Our Vision</h3>
              <p class="info-card-text">
                To become a premier football program in the region, recognized
                for developing well-rounded individuals who excel in football,
                academics, and life. We envision a future where our players are
                equipped with the skills, knowledge, and values needed to thrive
                and make a lasting impact in their communities.
              </p>
            </div>
          </article>
        </div>

        <!-- Values -->
        <div class="col-lg-4">
          <article class="info-card h-100">
            <div
              class="info-card-image"
              style="background-image: url(/images/values.jpg)"
            >
              <div class="info-card-overlay"></div>
              <div class="info-card-icon">
                <i class="fas fa-heart"></i>
              </div>
            </div>
            <div class="info-card-content">
              <h3 class="info-card-title">Our Values</h3>
              <ul class="values-list">
                <li v-for="value in values" :key="value.title">
                  <span class="value-dot"></span>
                  <div>
                    <strong>{{ value.title }}:</strong> {{ value.desc }}
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  background: var(--surface-primary);
}

.info-card {
  background: var(--white);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  display: flex;
  flex-direction: column;
}

.info-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

.info-card-image {
  position: relative;
  height: 210px;
  background-size: cover;
  background-position: center;
}

.info-card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(7, 17, 33, 0.55), transparent 60%);
}

.info-card-icon {
  position: absolute;
  bottom: -22px;
  left: 1.5rem;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--accent-gold), var(--accent-gold-light));
  color: var(--primary-navy);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  box-shadow: var(--shadow-gold);
  border: 3px solid var(--white);
}

.info-card-content {
  padding: 2.25rem 1.5rem 1.75rem;
  flex: 1;
}

.info-card-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--primary-navy);
  margin-bottom: 0.9rem;
}

.info-card-text {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.7;
  margin: 0;
}

.values-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.values-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.values-list strong {
  color: var(--primary-navy);
}

.value-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-gold);
  margin-top: 0.45rem;
  flex-shrink: 0;
}
</style>
