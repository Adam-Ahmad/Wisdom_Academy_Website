<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import Navbar from "./Navbar.vue";
import HeroSection from "./HeroSection.vue";
import AboutSection from "./AboutSection.vue";
import TeamsSection from "./TeamsSection.vue";
import NewsSection from "./NewsSection.vue";
import EventsSection from "./EventsSection.vue";
import PartnersSection from "./PartnersSection.vue";
import ContactSection from "./ContactSection.vue";
import FooterSection from "./FooterSection.vue";

const router = useRouter();
const showScrollTop = ref(false);

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 500;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const openRegistration = () => {
  router.push("/join");
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <div class="home-page">
    <Navbar @open-register="openRegistration" />
    <main>
      <HeroSection @open-register="openRegistration" />
      <AboutSection />
      <TeamsSection />
      <NewsSection />
      <EventsSection />
      <PartnersSection />
      <ContactSection />
    </main>
    <FooterSection />

    <button
      type="button"
      class="scroll-top"
      :class="{ visible: showScrollTop }"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <i class="fas fa-arrow-up"></i>
    </button>
  </div>
</template>
