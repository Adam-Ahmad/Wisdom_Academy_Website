<script setup>
const teams = [
  {
    name: "U10 WISDOM ELITE",
    stage: "Foundation Phase",
    desc: "Technical mastery, ball comfort, coordination, and love for the game.",
    badgeColor: "#f59e0b",
    image: "/images/Team3.jpg",
  },
  {
    name: "U15 PRO PATH",
    stage: "Development Phase",
    desc: "Tactical intelligence, positional awareness, and competitive match tempo.",
    badgeColor: "#2563eb",
    image: "/images/Team2.jpeg",
  },
  {
    name: "+18 Senior W.A.F",
    stage: "Performance Phase",
    desc: "Professional readiness, physical conditioning, and leadership on the pitch.",
    badgeColor: "#10b981",
    image: "/images/seniorTeam.jpg",
  },
];
</script>

<template>
  <section class="section teams-section" id="pathway">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">PLAYER PATHWAY</span>
        <h2 class="section-title">Three stages. One standard.</h2>
        <p class="section-subtitle">
          Structured development tiers designed for every stage of a player's
          athletic and personal evolution.
        </p>
      </div>

      <div class="row g-4">
        <div class="col-md-4" v-for="team in teams" :key="team.name">
          <article class="team-card h-100">
            <div class="team-image-wrapper">
              <img :src="team.image" :alt="team.name" class="team-image" />
              <div class="team-image-gradient"></div>
              <span
                class="team-badge"
                :style="{ backgroundColor: team.badgeColor }"
              >
                {{ team.stage }}
              </span>
            </div>
            <div class="team-content">
              <h3 class="team-title">{{ team.name }}</h3>
              <p class="team-description">{{ team.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.teams-section {
  background: var(--surface-secondary);
  border-top: 1px solid var(--border-light);
  border-bottom: 1px solid var(--border-light);
}

.team-card {
  background: var(--white);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  display: flex;
  flex-direction: column;
}

.team-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

.team-image-wrapper {
  position: relative;
  aspect-ratio: 16 / 11;
  overflow: hidden;
}

.team-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.team-card:hover .team-image {
  transform: scale(1.06);
}

.team-image-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(7, 17, 33, 0.45), transparent 55%);
}

.team-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  color: var(--white);
  font-family: var(--font-display);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
}

.team-content {
  padding: 1.5rem;
  flex: 1;
}

.team-title {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--primary-navy);
  margin-bottom: 0.55rem;
}

.team-description {
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.65;
  margin: 0;
}
</style>
