<script setup>
const partners = [
  { code: "URCS", name: "Uganda Red Cross Society" },
  { code: "KCCA", name: "Kampala Capital City Authority" },
  { code: "TPO", name: "Transcultural Psychosocial Org" },
  { code: "OPM", name: "Office of the Prime Minister" },
];
</script>

<template>
  <section class="partners-section">
    <div class="container">
      <p class="partners-title">OUR COMMUNITY &amp; INSTITUTIONAL PARTNERS</p>
      <div class="row g-3 justify-content-center">
        <div
          class="col-6 col-md-3"
          v-for="partner in partners"
          :key="partner.code"
        >
          <div class="partner-card" :title="partner.name">
            <span class="partner-code">{{ partner.code }}</span>
            <span class="partner-name">{{ partner.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partners-section {
  padding: 3.75rem 0;
  background: var(--primary-navy-mid);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.partners-title {
  text-align: center;
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: var(--accent-gold);
  margin-bottom: 2rem;
}

.partner-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  padding: 1.35rem 1rem;
  text-align: center;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  transition: transform var(--transition-base), border-color var(--transition-base),
    background-color var(--transition-base);
}

.partner-card:hover {
  transform: translateY(-3px);
  border-color: rgba(245, 158, 11, 0.45);
  background: rgba(255, 255, 255, 0.08);
}

.partner-code {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  color: var(--white);
}

.partner-name {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.35;
}
</style>
