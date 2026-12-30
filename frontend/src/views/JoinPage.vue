<script setup>
import { ref, computed } from 'vue';
import { api } from '../services/api';
import Navbar from '../components/Navbar.vue';

const loading = ref(false);
const errorMsg = ref("");
const showSuccess = ref(false);
const fieldErrors = ref({});

const formData = ref({
  firstName: "",
  lastName: "",
  dob: "",
  gender: "",
  ageGroup: "",
  parentName: "",
  parentEmail: "",
  phone: "",
  emergencyContact: "",
  position: "",
  experience: "",
  medicalNotes: "",
});

const calculateAge = (dobString) => {
  if (!dobString) return 0;
  const today = new Date();
  const birthDate = new Date(dobString);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

const age = computed(() => calculateAge(formData.value.dob));

const validateField = (field, value) => {
  const errors = {};

  switch (field) {
    case 'firstName':
      if (!value?.trim()) errors.firstName = 'First name is required';
      else if (value.trim().length < 2) errors.firstName = 'First name must be at least 2 characters';
      break;
    case 'lastName':
      if (!value?.trim()) errors.lastName = 'Last name is required';
      else if (value.trim().length < 2) errors.lastName = 'Last name must be at least 2 characters';
      break;
    case 'dob':
      if (!value) errors.dob = 'Date of birth is required';
      else {
        const age = calculateAge(value);
        if (age < 6 || age > 21) errors.dob = `Player must be between 6 and 21 years old (Current age: ${age})`;
      }
      break;
    case 'gender':
      if (!value) errors.gender = 'Please select a gender';
      break;
    case 'ageGroup':
      if (!value) errors.ageGroup = 'Please select an age group';
      break;
    case 'position':
      if (!value) errors.position = 'Please select a preferred position';
      break;
    case 'parentName':
      if (!value?.trim()) errors.parentName = 'Parent/Guardian name is required';
      break;
    case 'parentEmail':
      if (!value?.trim()) errors.parentEmail = 'Parent/Guardian email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors.parentEmail = 'Invalid email format';
      break;
    case 'phone':
      if (!value?.trim()) errors.phone = 'Phone number is required';
      else if (!/^\+?[\d\s\-()]{10,}$/.test(value)) errors.phone = 'Invalid phone number format';
      break;
  }

  return errors;
};

const validateForm = () => {
  fieldErrors.value = {};
  const fields = ['firstName', 'lastName', 'dob', 'gender', 'ageGroup', 'position', 'parentName', 'parentEmail', 'phone'];
  let hasErrors = false;
  
  fields.forEach(field => {
    const fieldError = validateField(field, formData.value[field]);
    Object.assign(fieldErrors.value, fieldError);
    if (Object.keys(fieldError).length > 0) hasErrors = true;
  });
  
  return !hasErrors;
};

const handleFieldBlur = (field) => {
  const error = validateField(field, formData.value[field]);
  if (Object.keys(error).length > 0) {
    fieldErrors.value = { ...fieldErrors.value, ...error };
  } else {
    delete fieldErrors.value[field];
  }
};

const submitRegistration = async () => {
  if (!validateForm()) return;

  loading.value = true;
  errorMsg.value = "";

  try {
    const response = await api.registrations.create({
      firstName: formData.value.firstName,
      lastName: formData.value.lastName,
      dob: formData.value.dob,
      ageGroup: formData.value.ageGroup,
      parentName: formData.value.parentName,
      parentEmail: formData.value.parentEmail,
      phone: formData.value.phone,
      medicalNotes: formData.value.medicalNotes,
      gender: formData.value.gender,
      emergencyContact: formData.value.emergencyContact,
      position: formData.value.position,
      experience: formData.value.experience,
    });

    if (response.success) {
      showSuccess.value = true;
    } else {
      throw new Error(response.message || 'Registration submission failed');
    }
  } catch (err) {
    if (err.errors) {
      fieldErrors.value = err.errors.reduce((acc, e) => {
        acc[e.field] = e.message;
        return acc;
      }, {});
      errorMsg.value = 'Please fix the errors below';
    } else {
      errorMsg.value = err.message || 'Something went wrong. Please try again.';
    }
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  showSuccess.value = false;
  errorMsg.value = "";
  fieldErrors.value = {};
  formData.value = {
    firstName: "", lastName: "", dob: "", gender: "", ageGroup: "",
    parentName: "", parentEmail: "", phone: "", emergencyContact: "",
    position: "", experience: "", medicalNotes: "",
  };
};

const ageGroups = [
  { id: 'U8', label: 'U8', desc: 'Under 8 yrs' },
  { id: 'U10', label: 'U10', desc: 'Under 10 yrs' },
  { id: 'U12', label: 'U12', desc: 'Under 12 yrs' },
  { id: 'U15', label: 'U15', desc: 'Under 15 yrs' },
  { id: 'U16', label: 'U16', desc: 'Under 16 yrs' },
  { id: 'U18', label: 'U18', desc: 'Under 18 yrs' },
  { id: 'Senior', label: 'Senior', desc: '18+ yrs' }
];

const positions = [
  { value: 'goalkeeper', label: 'Goalkeeper' },
  { value: 'defender', label: 'Defender' },
  { value: 'midfielder', label: 'Midfielder' },
  { value: 'forward', label: 'Forward / Striker' },
  { value: 'flexible', label: 'Flexible / Multiple Positions' }
];

const genders = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' }
];

const selectAgeGroup = (val) => {
  formData.value.ageGroup = val;
  delete fieldErrors.value.ageGroup;
};
</script>

<template>
  <div class="join-page">
    <Navbar @open-register="() => {}" />
    
    <main class="join-main">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-12 col-lg-10 col-xl-8">
            <div class="join-card">
              <div class="join-header text-center mb-5">
                <div class="join-badge mb-3">
                  <i class="fas fa-user-plus"></i>
                </div>
                <h1 class="join-title">JOIN THE ACADEMY</h1>
                <p class="join-subtitle">
                  Begin your journey to professional football. Complete the form below 
                  to register for our development program.
                </p>
              </div>

              <div v-if="showSuccess" class="success-screen text-center">
                <i class="fas fa-check-circle success-icon mb-4"></i>
                <h2 class="success-title">REGISTRATION SUCCESSFUL!</h2>
                <p class="success-subtitle">
                  We have received your academy application. Our performance coaching staff 
                  will review the details and reach out within 5-7 business days.
                </p>
                <button class="btn btn-primary btn-lg mt-4" @click="resetForm">
                  <i class="fas fa-home me-2"></i>RETURN TO HOMEPAGE
                </button>
              </div>

              <form v-else @submit.prevent="submitRegistration" class="join-form">
                <div v-if="errorMsg" class="alert alert-error d-flex align-items-start gap-3 mb-4" role="alert">
                  <i class="fas fa-exclamation-circle mt-0.5" aria-hidden="true"></i>
                  <div>{{ errorMsg }}</div>
                </div>

                <!-- Section 1: Personal Info -->
                <fieldset class="form-section mb-5">
                  <legend class="section-legend">Personal Information</legend>
                  <div class="row g-4">
                    <div class="col-md-6">
                      <label class="form-label" for="firstName">First Name <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-user"></i></span>
                        <input
                          id="firstName"
                          v-model="formData.firstName"
                          type="text"
                          class="form-control"
                          :class="{ error: fieldErrors.firstName }"
                          placeholder="Enter first name"
                          required
                          @blur="handleFieldBlur('firstName')"
                          autocomplete="given-name"
                        />
                      </div>
                      <p v-if="fieldErrors.firstName" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.firstName }}</p>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label" for="lastName">Last Name <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-user"></i></span>
                        <input
                          id="lastName"
                          v-model="formData.lastName"
                          type="text"
                          class="form-control"
                          :class="{ error: fieldErrors.lastName }"
                          placeholder="Enter last name"
                          required
                          @blur="handleFieldBlur('lastName')"
                          autocomplete="family-name"
                        />
                      </div>
                      <p v-if="fieldErrors.lastName" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.lastName }}</p>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label" for="dob">Date of Birth <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-calendar-alt"></i></span>
                        <input
                          id="dob"
                          v-model="formData.dob"
                          type="date"
                          class="form-control"
                          :class="{ error: fieldErrors.dob }"
                          required
                          @blur="handleFieldBlur('dob')"
                          :max="new Date().toISOString().split('T')[0]"
                        />
                      </div>
                      <p v-if="fieldErrors.dob" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.dob }}</p>
                      <p v-else-if="age > 0" class="form-text text-muted"><i class="fas fa-info-circle me-1"></i>Player age: {{ age }} years old</p>
                      <p v-else class="form-text text-muted"><i class="fas fa-info-circle me-1"></i>Eligible players: 6 - 21 years old.</p>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label" for="gender">Gender <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-venus-mars"></i></span>
                        <select
                          id="gender"
                          v-model="formData.gender"
                          class="form-select"
                          :class="{ error: fieldErrors.gender }"
                          required
                          @blur="handleFieldBlur('gender')"
                        >
                          <option value="">Select Gender</option>
                          <option v-for="g in genders" :key="g.value" :value="g.value">{{ g.label }}</option>
                        </select>
                      </div>
                      <p v-if="fieldErrors.gender" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.gender }}</p>
                    </div>
                  </div>
                </fieldset>

                <!-- Section 2: Academy Selection -->
                <fieldset class="form-section mb-5">
                  <legend class="section-legend">Academy Selection</legend>
                  
                  <label class="form-label mb-3">Age Group <span class="required" aria-hidden="true">*</span></label>
                  <div class="age-selector-grid mb-5" role="radiogroup" aria-label="Select age group">
                    <button
                      v-for="grp in ageGroups"
                      :key="grp.id"
                      type="button"
                      class="age-card-btn"
                      :class="{ selected: formData.ageGroup === grp.id, error: fieldErrors.ageGroup && !formData.ageGroup }"
                      @click="selectAgeGroup(grp.id)"
                      :aria-pressed="formData.ageGroup === grp.id"
                    >
                      <span class="age-main-label">{{ grp.label }}</span>
                      <span class="age-sub-desc">{{ grp.desc }}</span>
                    </button>
                  </div>
                  <p v-if="fieldErrors.ageGroup && !formData.ageGroup" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.ageGroup }}</p>

                  <div class="row g-4">
                    <div class="col-md-12">
                      <label class="form-label" for="position">Preferred Position <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-running"></i></span>
                        <select
                          id="position"
                          v-model="formData.position"
                          class="form-select"
                          :class="{ error: fieldErrors.position }"
                          required
                          @blur="handleFieldBlur('position')"
                        >
                          <option value="">Select preferred position</option>
                          <option v-for="p in positions" :key="p.value" :value="p.value">{{ p.label }}</option>
                        </select>
                      </div>
                      <p v-if="fieldErrors.position" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.position }}</p>
                    </div>
                  </div>
                </fieldset>

                <!-- Section 3: Guardian & Experience -->
                <fieldset class="form-section mb-5">
                  <legend class="section-legend">Guardian & Performance Info</legend>
                  <div class="row g-4">
                    <div class="col-md-6">
                      <label class="form-label" for="parentName">Parent / Guardian Name <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-user-shield"></i></span>
                        <input
                          id="parentName"
                          v-model="formData.parentName"
                          type="text"
                          class="form-control"
                          :class="{ error: fieldErrors.parentName }"
                          placeholder="Full name"
                          required
                          @blur="handleFieldBlur('parentName')"
                          autocomplete="name"
                        />
                      </div>
                      <p v-if="fieldErrors.parentName" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.parentName }}</p>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label" for="parentEmail">Parent / Guardian Email <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-envelope"></i></span>
                        <input
                          id="parentEmail"
                          v-model="formData.parentEmail"
                          type="email"
                          class="form-control"
                          :class="{ error: fieldErrors.parentEmail }"
                          placeholder="email@example.com"
                          required
                          @blur="handleFieldBlur('parentEmail')"
                          autocomplete="email"
                        />
                      </div>
                      <p v-if="fieldErrors.parentEmail" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.parentEmail }}</p>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label" for="phone">Phone Number <span class="required" aria-hidden="true">*</span></label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-phone"></i></span>
                        <input
                          id="phone"
                          v-model="formData.phone"
                          type="tel"
                          class="form-control"
                          :class="{ error: fieldErrors.phone }"
                          placeholder="+1 (234) 567-8900"
                          required
                          @blur="handleFieldBlur('phone')"
                          autocomplete="tel"
                        />
                      </div>
                      <p v-if="fieldErrors.phone" class="form-error"><i class="fas fa-exclamation-circle me-1"></i>{{ fieldErrors.phone }}</p>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label" for="emergencyContact">Emergency Contact Phone</label>
                      <div class="input-group">
                        <span class="input-group-text input-icon"><i class="fas fa-phone-alt"></i></span>
                        <input
                          id="emergencyContact"
                          v-model="formData.emergencyContact"
                          type="tel"
                          class="form-control"
                          placeholder="+1 (234) 567-8900"
                          autocomplete="tel"
                        />
                      </div>
                    </div>
                    <div class="col-12">
                      <label class="form-label" for="experience">Previous Football Experience</label>
                      <div class="input-group">
                        <span class="input-group-text input-icon textarea-icon"><i class="fas fa-history"></i></span>
                        <textarea
                          id="experience"
                          v-model="formData.experience"
                          class="form-control textarea-field"
                          rows="3"
                          placeholder="Detail any previous academy, club, or training experience..."
                        ></textarea>
                      </div>
                    </div>
                    <div class="col-12">
                      <label class="form-label" for="medicalNotes">Medical Conditions / Allergies</label>
                      <div class="input-group">
                        <span class="input-group-text input-icon textarea-icon"><i class="fas fa-notes-medical"></i></span>
                        <textarea
                          id="medicalNotes"
                          v-model="formData.medicalNotes"
                          class="form-control textarea-field"
                          rows="3"
                          placeholder="List any medical issues or allergies coaches should know..."
                        ></textarea>
                      </div>
                      <p class="form-text text-muted"><i class="fas fa-lock me-1"></i>This information is confidential and only shared with coaching staff</p>
                    </div>
                  </div>
                </fieldset>

                <button
                  type="submit"
                  class="btn btn-primary btn-lg w-100 mt-2"
                  :disabled="loading"
                >
                  <span v-if="loading" class="spinner spinner-sm me-2" role="status" aria-hidden="true"></span>
                  <i v-else class="fas fa-paper-plane me-2"></i> SUBMIT REGISTRATION
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="join-footer">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <div class="footer-brand">WISDOM <span>ACADEMY FOOTBALL</span></div>
            <p class="footer-text">
              Building the bridge between raw potential and professional wisdom since 2010.
            </p>
          </div>
          <div class="col-lg-8 text-lg-end">
            <div class="social-links justify-content-lg-end">
              <a href="https://www.instagram.com/wisdomacademyfootball?utm_source=qr&igsh=MWV5YWVycTRiZXd6OQ==" target="_blank"><i class="fab fa-instagram"></i></a>
              <a href="https://www.facebook.com/profile.php?id=61550477043964" target="_blank"><i class="fab fa-facebook-f"></i></a>
              <a href="https://wa.me/+256785853463" target="_blank"><i class="fab fa-whatsapp"></i></a>
            </div>
            <p class="mb-0 mt-2 small text-muted">&copy; 2026 WISDOM ACADEMY FOOTBALL. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.join-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.join-main {
  flex: 1;
  padding: var(--space-12) 0 var(--space-8);
}

.join-card {
  background: var(--surface-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-2xl);
  padding: var(--space-8);
  box-shadow: var(--shadow-xl);
}

.join-header .join-badge {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--accent-gold), var(--accent-gold-light));
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-2xl);
  color: var(--primary-navy);
  box-shadow: var(--shadow-gold);
  margin: 0 auto;
}

.join-title {
  font-family: var(--font-display);
  font-weight: var(--font-black);
  font-size: var(--text-4xl);
  color: var(--primary-navy);
  margin-bottom: var(--space-3);
  letter-spacing: -0.02em;
}

.join-subtitle {
  color: var(--text-secondary);
  font-size: var(--text-lg);
  max-width: 600px;
  margin: 0 auto;
  line-height: var(--leading-relaxed);
}

.form-section {
  padding-bottom: var(--space-6);
  border-bottom: 1px solid var(--border-light);
}

.form-section:last-of-type {
  border-bottom: none;
}

.section-legend {
  font-family: var(--font-display);
  font-weight: var(--font-bold);
  font-size: var(--text-xl);
  color: var(--accent-gold);
  margin-bottom: var(--space-5);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid rgba(245, 158, 11, 0.2);
}

.required {
  color: var(--error);
  margin-left: var(--space-1);
}

.age-selector-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: var(--space-3);
}

.age-card-btn {
  background: rgba(10, 22, 40, 0.04);
  border: 2px solid var(--border-medium);
  color: var(--primary-navy);
  border-radius: var(--radius-lg);
  padding: var(--space-4) var(--space-2);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all var(--transition-fast);
}

.age-card-btn:hover {
  background: rgba(10, 22, 40, 0.08);
  border-color: var(--accent-gold);
  transform: translateY(-2px);
}

.age-card-btn.selected {
  background: rgba(245, 158, 11, 0.1);
  border-color: var(--accent-gold);
  color: var(--accent-gold);
  box-shadow: 0 0 20px rgba(245, 158, 11, 0.15);
}

.age-card-btn.error:not(.selected) {
  border-color: var(--error);
}

.age-main-label {
  font-family: var(--font-display);
  font-weight: var(--font-extrabold);
  font-size: var(--text-xl);
  line-height: 1;
}

.age-sub-desc {
  font-size: var(--text-xs);
  opacity: 0.75;
  margin-top: var(--space-1);
  text-align: center;
  line-height: 1.2;
}

.input-group .input-icon {
  color: var(--text-tertiary);
}

.input-group .form-control,
.input-group .form-select {
  border-radius: var(--radius-lg);
  background: var(--surface-primary);
  border: 1px solid var(--border-medium);
  color: var(--text-primary);
  padding: var(--space-3) var(--space-4);
}

.input-group .form-control::placeholder {
  color: var(--text-tertiary);
}

.input-group .form-control:focus,
.input-group .form-select:focus {
  border-color: var(--accent-gold);
  box-shadow: 0 0 0 3px rgb(245 158 11 / 0.15);
  background: var(--surface-primary);
}

.input-group .form-control.error,
.input-group .form-select.error {
  border-color: var(--error);
}

.input-group .form-control.error:focus,
.input-group .form-select.error:focus {
  box-shadow: 0 0 0 3px rgb(239 68 68 / 0.15);
}

.textarea-field {
  min-height: 100px;
  resize: vertical;
}

.form-error {
  display: block;
  margin-top: var(--space-1);
  font-size: var(--text-xs);
  color: var(--error);
  font-weight: var(--font-medium);
}

.success-screen {
  padding: var(--space-8) var(--space-4);
}

.success-icon {
  font-size: 5rem;
  color: var(--success);
  filter: drop-shadow(0 0 20px rgba(16, 185, 129, 0.4));
  animation: scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes scaleIn {
  from { transform: scale(0); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.success-title {
  font-family: var(--font-display);
  font-weight: var(--font-black);
  color: var(--primary-navy);
  letter-spacing: 0.02em;
  font-size: var(--text-2xl);
  margin-top: var(--space-4);
}

.success-subtitle {
  font-size: var(--text-lg);
  line-height: var(--leading-relaxed);
  max-width: 480px;
  margin: var(--space-5) auto 0;
  color: var(--text-secondary) !important;
}

.join-footer {
  background: var(--primary-navy);
  color: var(--white);
  padding: var(--space-8) 0;
  margin-top: auto;
}

.join-footer .footer-brand {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-black);
  margin-bottom: var(--space-3);
}

.join-footer .footer-text {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--space-3);
}

.join-footer .social-links a {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  font-size: var(--text-lg);
  transition: all var(--transition-base);
}

.join-footer .social-links a:hover {
  background: var(--accent-gold);
  color: var(--primary-navy);
  transform: translateY(-3px) rotate(5deg);
  box-shadow: var(--shadow-gold);
}

/* Responsive */
@media (max-width: 768px) {
  .join-main {
    padding: var(--space-8) 0 var(--space-6);
  }
  
  .join-card {
    padding: var(--space-5);
    border-radius: var(--radius-xl);
  }
  
  .join-title { font-size: var(--text-3xl); }
  .join-subtitle { font-size: var(--text-base); }
  
  .age-selector-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .section-legend { font-size: var(--text-lg); }
}

@media (max-width: 576px) {
  .age-selector-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .success-icon { animation: none !important; }
}
</style>