<script setup>
import { ref } from "vue";

const form = ref({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const submitted = ref(false);
const errorMsg = ref("");

const submitForm = () => {
  if (!form.value.name.trim() || !form.value.email.trim() || !form.value.message.trim()) {
    errorMsg.value = "Please fill in your name, email, and message.";
    return;
  }
  errorMsg.value = "";
  submitted.value = true;
  form.value = { name: "", email: "", subject: "", message: "" };
  setTimeout(() => {
    submitted.value = false;
  }, 5000);
};
</script>

<template>
  <section class="section contact-section" id="contact">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">REACH OUT</span>
        <h2 class="section-title">Get in touch with us</h2>
        <p class="section-subtitle">
          Have questions about trials, partnerships, or academy programs? Send
          us a message or visit our pitch.
        </p>
      </div>

      <div class="row g-4 align-items-stretch">
        <div class="col-lg-5">
          <div class="contact-card h-100">
            <h3 class="contact-title">Send a Message</h3>
            <p class="contact-text">
              Our coaching and operations team responds promptly to player and
              parent inquiries.
            </p>

            <div v-if="submitted" class="contact-success mb-3" role="status">
              <i class="fas fa-check-circle me-2"></i>
              Thank you for reaching out! Our team will contact you shortly.
            </div>

            <div v-if="errorMsg" class="alert-error mb-3" role="alert">
              {{ errorMsg }}
            </div>

            <form @submit.prevent="submitForm" class="contact-form">
              <div class="mb-3">
                <label class="form-label" for="contactName">Your Name</label>
                <input
                  id="contactName"
                  v-model="form.name"
                  type="text"
                  class="form-control waf-input"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label" for="contactEmail">Your Email</label>
                <input
                  id="contactEmail"
                  v-model="form.email"
                  type="email"
                  class="form-control waf-input"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label" for="contactSubject">Subject</label>
                <input
                  id="contactSubject"
                  v-model="form.subject"
                  type="text"
                  class="form-control waf-input"
                  placeholder="Trials, Sponsorship, General..."
                />
              </div>
              <div class="mb-4">
                <label class="form-label" for="contactMessage">Message</label>
                <textarea
                  id="contactMessage"
                  v-model="form.message"
                  class="form-control waf-input"
                  rows="4"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary w-100 py-3">
                <i class="fas fa-paper-plane"></i>
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        <div class="col-lg-7">
          <div class="map-card h-100">
            <iframe
              title="Wisdom Academy Football Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.543499976158!2d32.15606407371573!3d1.934885459418758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177a91007438f76d%3A0x5b8497ea161bccfb!2sWisdom%20Academy%20Football!5e0!3m2!1sen!2sug!4v1780688119544!5m2!1sen!2sug"
              width="100%"
              height="100%"
              style="border: 0; min-height: 420px; border-radius: 14px"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  background: var(--surface-primary);
}

.contact-card {
  background: var(--surface-secondary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  padding: 2rem;
  box-shadow: var(--shadow-sm);
}

.contact-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--primary-navy);
  margin-bottom: 0.45rem;
}

.contact-text {
  color: var(--text-secondary);
  font-size: 0.94rem;
  margin-bottom: 1.5rem;
}

.form-label {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--gray-700);
  margin-bottom: 0.4rem;
}

.waf-input {
  border-radius: var(--radius-md);
  border: 1px solid var(--border-medium);
  padding: 0.72rem 0.95rem;
  font-size: 0.95rem;
  background: var(--white);
  color: var(--text-primary);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.waf-input:focus {
  border-color: var(--accent-gold);
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.16);
  outline: none;
}

.contact-success {
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  font-weight: 600;
}

.map-card {
  background: var(--surface-secondary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  padding: 0.75rem;
  box-shadow: var(--shadow-sm);
  display: flex;
}
</style>
