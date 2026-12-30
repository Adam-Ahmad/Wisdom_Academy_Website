<script setup>
const emit = defineEmits(["open-register"]);

const emitRegister = () => {
  emit("open-register");
};
</script>

<template>
  <section class="hero" id="home">
    <div class="hero-orb hero-orb-one"></div>
    <div class="hero-orb hero-orb-two"></div>
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-7 hero-content">
          <div class="hero-badge">
            <span class="hero-badge-dot"></span>
            PLAYER DEVELOPMENT PROGRAM
          </div>
          <h1>Build skill.<br /><span>Shape character.</span></h1>
          <p class="hero-subtitle">
            A structured football academy helping young players grow with confidence,
            discipline and purpose.
          </p>
          <div class="hero-buttons">
            <a
              href="#"
              @click.prevent="emitRegister"
              class="btn btn-hero-primary"
            >
              Register to join <i class="fas fa-arrow-right"></i>
            </a>
            <a href="#about" class="btn btn-hero-outline">
              Explore the academy
            </a>
          </div>
        </div>
        <div class="col-lg-5 hero-visual" aria-hidden="true">
          <div class="hero-image-frame">
            <img src="/images/2players.jpg" alt="" />
            <div class="hero-stat-card">
              <strong>U10 - U18</strong>
              <span>Development pathways</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
