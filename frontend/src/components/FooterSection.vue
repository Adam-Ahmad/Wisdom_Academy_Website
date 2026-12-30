<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const email = ref("");
const newsletterSuccess = ref(false);
const newsletterError = ref("");

const subscribeNewsletter = () => {
  const trimmed = email.value.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    newsletterError.value = "Please enter a valid email address.";
    return;
  }
  newsletterError.value = "";
  newsletterSuccess.value = true;
  email.value = "";
  setTimeout(() => {
    newsletterSuccess.value = false;
  }, 4500);
};

const goToSection = (hash) => {
  if (route.path !== "/") {
    router.push({ path: "/", hash });
  } else {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <footer class="waf-footer">
    <div class="container">
      <div class="row g-4 pb-5">
        <div class="col-lg-4">
          <div class="footer-brand">
            WISDOM <span>ACADEMY FOOTBALL</span>
          </div>
          <p class="footer-text">
            Building the bridge between raw potential and professional wisdom
            since 2010. Developing skilled, disciplined, and community-minded
            athletes.
          </p>
          <div class="social-links">
            <a
              href="https://www.instagram.com/wisdomacademyfootball?utm_source=qr&igsh=MWV5YWVycTRiZXd6OQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Wisdom Academy Football on Instagram"
            >
              <i class="fab fa-instagram"></i>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61550477043964"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Wisdom Academy Football on Facebook"
            >
              <i class="fab fa-facebook-f"></i>
            </a>
            <a
              href="https://wa.me/+256785853463"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Wisdom Academy Football on WhatsApp"
            >
              <i class="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>

        <div class="col-6 col-lg-2">
          <h4 class="footer-title">Academy</h4>
          <ul class="footer-links">
            <li>
              <a href="#about" @click.prevent="goToSection('#about')">
                <i class="fas fa-chevron-right"></i>About Us
              </a>
            </li>
            <li>
              <a href="#pathway" @click.prevent="goToSection('#pathway')">
                <i class="fas fa-chevron-right"></i>Pathways
              </a>
            </li>
            <li>
              <a href="#news" @click.prevent="goToSection('#news')">
                <i class="fas fa-chevron-right"></i>News
              </a>
            </li>
            <li>
              <a href="#events" @click.prevent="goToSection('#events')">
                <i class="fas fa-chevron-right"></i>Events
              </a>
            </li>
          </ul>
        </div>

        <div class="col-6 col-lg-2">
          <h4 class="footer-title">Get Involved</h4>
          <ul class="footer-links">
            <li>
              <RouterLink to="/join">
                <i class="fas fa-chevron-right"></i>Join Academy
              </RouterLink>
            </li>
            <li>
              <a href="#contact" @click.prevent="goToSection('#contact')">
                <i class="fas fa-chevron-right"></i>Contact Us
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/+256785853463"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i class="fab fa-whatsapp"></i>WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div class="col-lg-4">
          <h4 class="footer-title">Newsletter</h4>
          <p class="footer-text">
            Subscribe for trial dates, match updates, and academy announcements.
          </p>
          <form class="newsletter-form" @submit.prevent="subscribeNewsletter" novalidate>
            <input
              v-model="email"
              type="email"
              class="newsletter-input"
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              required
            />
            <button type="submit" class="btn btn-primary btn-newsletter">
              <i class="fas fa-paper-plane"></i>
              <span>Subscribe</span>
            </button>
          </form>
          <p v-if="newsletterError" class="newsletter-msg error">
            {{ newsletterError }}
          </p>
          <p v-if="newsletterSuccess" class="newsletter-msg success">
            <i class="fas fa-check-circle me-1"></i>Successfully subscribed!
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="mb-0">
          &copy; {{ new Date().getFullYear() }} WISDOM ACADEMY FOOTBALL. ALL RIGHTS RESERVED.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.waf-footer {
  background: var(--primary-navy);
  color: var(--white);
  padding: 4.5rem 0 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-brand {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 900;
  letter-spacing: 0.04em;
  color: var(--white);
  margin-bottom: 0.9rem;
}

.footer-brand span {
  color: var(--accent-gold);
}

.footer-text {
  color: rgba(255, 255, 255, 0.68);
  font-size: 0.92rem;
  line-height: 1.7;
  margin-bottom: 1.25rem;
}

.footer-title {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-gold);
  margin-bottom: 1.15rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer-links a i {
  font-size: 0.7rem;
  color: var(--accent-gold);
}

.footer-links a:hover {
  color: var(--white);
  transform: translateX(3px);
}

.social-links {
  display: flex;
  gap: 0.75rem;
}

.social-links a {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}

.social-links a:hover {
  background: var(--accent-gold);
  border-color: var(--accent-gold);
  color: var(--primary-navy);
  transform: translateY(-2px);
}

.newsletter-form {
  display: flex;
  gap: 0.6rem;
}

.newsletter-input {
  flex: 1;
  min-width: 0;
  padding: 0.7rem 1rem;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.07);
  color: var(--white);
  font-size: 0.9rem;
}

.newsletter-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.newsletter-input:focus {
  outline: none;
  border-color: var(--accent-gold);
  background: rgba(255, 255, 255, 0.11);
}

.btn-newsletter {
  padding: 0.7rem 1.25rem;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.newsletter-msg {
  margin-top: 0.65rem;
  margin-bottom: 0;
  font-size: 0.82rem;
  font-weight: 600;
}

.newsletter-msg.success {
  color: #34d399;
}

.newsletter-msg.error {
  color: #fca5a5;
}

.footer-bottom {
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.55);
}

@media (max-width: 575.98px) {
  .newsletter-form {
    flex-direction: column;
  }

  .btn-newsletter {
    width: 100%;
  }
}
</style>
