<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const props = defineProps({
  alwaysSolid: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["open-register"]);

const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
const isScrolled = ref(false);

const navItems = [
  { label: "Home", hash: "#home" },
  { label: "About", hash: "#about" },
  { label: "Pathway", hash: "#pathway" },
  { label: "News", hash: "#news" },
  { label: "Events", hash: "#events" },
  { label: "Contact", hash: "#contact" },
];

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40;
};

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
};

const closeMenu = () => {
  menuOpen.value = false;
};

const navigateToSection = (hash) => {
  closeMenu();
  if (route.path !== "/") {
    router.push({ path: "/", hash });
  } else {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
};

const emitRegister = () => {
  closeMenu();
  emit("open-register");
  if (route.path !== "/join") {
    router.push("/join");
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <nav
    class="waf-navbar navbar navbar-expand-lg fixed-top"
    :class="{ scrolled: isScrolled || alwaysSolid, 'menu-open': menuOpen }"
    aria-label="Main navigation"
  >
    <div class="container">
      <RouterLink class="navbar-brand" to="/" @click="closeMenu">
        <img
          src="/images/Logo.jpeg"
          alt="Wisdom Academy Football logo"
          class="brand-logo"
        />
        <span class="brand-copy">
          <strong>WISDOM</strong>
          <small>ACADEMY FOOTBALL</small>
        </span>
      </RouterLink>

      <button
        class="navbar-toggler waf-toggler"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <i :class="menuOpen ? 'fas fa-times' : 'fas fa-bars'"></i>
      </button>

      <div class="collapse navbar-collapse" :class="{ show: menuOpen }">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          <li class="nav-item" v-for="item in navItems" :key="item.hash">
            <a
              class="nav-link waf-nav-link"
              :href="item.hash"
              @click.prevent="navigateToSection(item.hash)"
            >
              {{ item.label }}
            </a>
          </li>
          <li class="nav-item ms-lg-3 mt-3 mt-lg-0">
            <button
              type="button"
              class="btn btn-primary btn-join-cta w-100 w-lg-auto"
              @click="emitRegister"
            >
              <span>Join Academy</span>
              <i class="fas fa-arrow-right"></i>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.waf-navbar {
  padding: 1rem 0;
  background: transparent;
  transition: background-color 0.3s ease, padding 0.3s ease, box-shadow 0.3s ease;
  z-index: 1030;
}

.waf-navbar.scrolled,
.waf-navbar.menu-open {
  background: rgba(7, 17, 33, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  padding: 0.7rem 0;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.22);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0;
}

.brand-logo {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: cover;
  border: 2px solid rgba(245, 158, 11, 0.75);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.brand-copy strong {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.1rem;
  letter-spacing: 0.08em;
  color: var(--white);
}

.brand-copy small {
  font-family: var(--font-display);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--accent-gold);
}

.waf-nav-link {
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.86) !important;
  padding: 0.55rem 0.9rem !important;
  border-radius: var(--radius-full);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.waf-nav-link:hover,
.waf-nav-link:focus-visible {
  color: var(--accent-gold-light) !important;
  background: rgba(255, 255, 255, 0.06);
}

.btn-join-cta {
  padding: 0.62rem 1.35rem;
  font-size: 0.82rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.waf-toggler {
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 10px;
  color: var(--white);
  width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.waf-toggler:focus {
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.35);
}

@media (min-width: 992px) {
  .waf-toggler {
    display: none;
  }
}

@media (max-width: 991.98px) {
  .navbar-collapse {
    padding-top: 1rem;
    padding-bottom: 0.5rem;
  }

  .waf-nav-link {
    padding: 0.7rem 1rem !important;
  }
}
</style>
