<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../services/api';

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(["close"]);

const step = ref(1);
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

const validateStep = () => {
  fieldErrors.value = {};
  const fieldsToValidate = [];

  if (step.value === 1) {
    fieldsToValidate.push('firstName', 'lastName', 'dob', 'gender');
  } else if (step.value === 2) {
    fieldsToValidate.push('ageGroup', 'position');
  } else if (step.value === 3) {
    fieldsToValidate.push('parentName', 'parentEmail', 'phone');
  }

  let hasErrors = false;
  fieldsToValidate.forEach(field => {
    const fieldError = validateField(field, formData.value[field]);
    Object.assign(fieldErrors.value, fieldError);
    if (Object.keys(fieldError).length > 0) hasErrors = true;
  });

  return !hasErrors;
};

const nextStep = () => {
  if (validateStep()) {
    errorMsg.value = "";
    if (step.value < 3) step.value++;
  }
};

const prevStep = () => {
  errorMsg.value = "";
  fieldErrors.value = {};
  if (step.value > 1) step.value--;
};

const selectAgeGroup = (val) => {
  formData.value.ageGroup = val;
  fieldErrors.value.ageGroup = '';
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
  if (!validateStep()) return;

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
      // Optional extras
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
      // Validation errors from server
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
  step.value = 1;
  showSuccess.value = false;
  errorMsg.value = "";
  fieldErrors.value = {};
  formData.value = {
    firstName: "", lastName: "", dob: "", gender: "", ageGroup: "",
    parentName: "", parentEmail: "", phone: "", emergencyContact: "",
    position: "", experience: "", medicalNotes: "",
  };
  emit("close");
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

// Close on Escape key
onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
});

const handleKeydown = (e) => {
  if (!props.isOpen) return;
  if (e.key === 'Escape') {
    resetForm();
  }
};

// Trap focus in modal
const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
let firstFocusable = null;
let lastFocusable = null;

const handleTabKey = (e) => {
  if (e.key !== 'Tab') return;

  const focusable = Array.from(document.querySelectorAll('.registration-modal-card ' + focusableElements))
    .filter(el => !el.disabled && el.offsetParent !== null);

  if (focusable.length === 0) return;

  firstFocusable = focusable[0];
  lastFocusable = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === firstFocusable) {
    e.preventDefault();
    lastFocusable.focus();
  } else if (!e.shiftKey && document.activeElement === lastFocusable) {
    e.preventDefault();
    firstFocusable.focus();
  }
};
</script>

<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="resetForm" @keydown="handleTabKey">
    <div class="registration-modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="close-btn" @click="resetForm" aria-label="Close registration form">&times;</button>

      <!-- Success Message -->
      <div v-if="showSuccess" class="success-screen text-center">
        <i class="fas fa-check-circle success-icon mb-4"></i>
        <h2 class="success-title">REGISTRATION SUCCESSFUL!</h2>
        <p class="success-subtitle">
          We have received your academy application. Our performance coaching staff will review the details and reach out within 5-7 business days.
        </p>
        <button class="btn btn-primary btn-lg mt-4" @click="resetForm">
          <i class="fas fa-home me-2"></i>RETURN TO HOMEPAGE
        </button>
      </div>

      <div v-else>
        <!-- Modal Header -->
        <div class="modal-header-section text-center">
          <div class="header-badge-icon">
            <i class="fas fa-user-plus"></i>
          </div>
          <h2 id="modal-title" class="form-main-title">ACADEMY REGISTRATION</h2>
          <p class="form-main-subtitle">Begin your player development pathway to elite levels.</p>
        </div>

        <!-- Progress Steps -->
        <div class="progress-steps-container" role="progressbar" aria-valuenow="step" aria-valuemin="1" aria-valuemax="3">
          <div class="progress-line" :style="{ width: ((step - 1) * 50) + '%' }" aria-hidden="true"></div>
          <div class="step-point" :class="{ active: step >= 1, completed: step > 1 }">
            <span class="step-num">1</span>
            <span class="step-text">Profile</span>
          </div>
          <div class="step-point" :class="{ active: step >= 2, completed: step > 2 }">
            <span class="step-num">2</span>
            <span class="step-text">Academy</span>
          </div>
          <div class="step-point" :class="{ active: step >= 3 }">
            <span class="step-num">3</span>
            <span class="step-text">Submit</span>
          </div>
        </div>

        <!-- Error Alert -->
        <div v-if="errorMsg" class="alert alert-error d-flex align-items-start gap-3 mt-4 mb-3" role="alert">
          <i class="fas fa-exclamation-circle mt-0.5" aria-hidden="true"></i>
          <div>{{ errorMsg }}</div>
        </div>

        <!-- Step 1: Personal Info -->
        <div v-if="step === 1" class="step-content mt-4" role="group" aria-labelledby="step1-title">
          <h4 id="step1-title" class="step-section-title">Personal Information</h4>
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
        </div>

        <!-- Step 2: Academy Tiers & Details -->
        <div v-if="step === 2" class="step-content mt-4" role="group" aria-labelledby="step2-title">
          <h4 id="step2-title" class="step-section-title">Academy Selection</h4>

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
        </div>

        <!-- Step 3: Guardian Details & Experience -->
        <div v-if="step === 3" class="step-content mt-4" role="group" aria-labelledby="step3-title">
          <h4 id="step3-title" class="step-section-title">Guardian & Performance Info</h4>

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
            </div>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="modal-footer-nav d-flex justify-content-between flex-wrap gap-3 mt-6 pt-4 border-top border-medium">
          <button
            type="button"
            class="btn btn-secondary-outline"
            :disabled="step === 1 || loading"
            @click="prevStep"
          >
            <i class="fas fa-chevron-left me-2"></i> BACK
          </button>

          <div class="d-flex gap-3 ms-auto">
            <button
              v-if="step < 3"
              type="button"
              class="btn btn-primary"
              @click="nextStep"
            >
              NEXT <i class="fas fa-chevron-right ms-2"></i>
            </button>

            <button
              v-else
              type="button"
              class="btn btn-primary btn-lg"
              :disabled="loading"
              @click="submitRegistration"
            >
              <span v-if="loading" class="spinner spinner-sm me-2" role="status" aria-hidden="true"></span>
              <i v-else class="fas fa-paper-plane me-2"></i> SUBMIT REGISTRATION
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Modal Overlay */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(4, 10, 20, 0.8);
  backdrop-filter: blur(12px);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--space-4);
  animation: fadeIn 0.3s ease forwards;
}

/* Modal Card */
.registration-modal-card {
  background: var(--primary-navy);
  border: 1px solid rgba(245, 158, 11, 0.2);
  border-radius: var(--radius-2xl);
  width: 100%;
  max-width: 720px;
  padding: var(--space-8);
  position: relative;
  box-shadow: var(--shadow-2xl);
  color: var(--white);
  animation: modalFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  max-height: 95vh;
  overflow-y: auto;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Close Button */
.close-btn {
  position: absolute;
  top: var(--space-5);
  right: var(--space-5);
  background: transparent;
  border: none;
  font-size: var(--text-3xl);
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: color var(--transition-fast), transform var(--transition-fast);
  line-height: 1;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
}

.close-btn:hover {
  color: var(--accent-gold);
  background: rgba(245, 158, 11, 0.1);
  transform: rotate(90deg);
}

.close-btn:focus-visible {
  outline: 2px solid var(--accent-gold);
  outline-offset: 2px;
}

/* Header */
.modal-header-section {
  margin-bottom: var(--space-8);
}

.header-badge-icon {
  width: 72px;
  height: 72px;
  background: var(--accent-gold);
  border-radius: 50%;
  color: var(--primary-navy);
  font-size: var(--text-3xl);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--space-4);
  box-shadow: var(--shadow-gold-lg);
}

.form-main-title {
  font-family: var(--font-display);
  font-weight: var(--font-black);
  letter-spacing: 0.02em;
  font-size: var(--text-2xl);
  margin-bottom: var(--space-2);
  color: var(--white);
}

.form-main-subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--text-base);
  max-width: 400px;
  margin: 0 auto;
}

/* Progress Steps */
.progress-steps-container {
  display: flex;
  justify-content: space-between;
  position: relative;
  margin: 0 auto var(--space-8);
  max-width: 480px;
  z-index: 1;
}

.progress-steps-container::before {
  content: "";
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.1);
  z-index: -1;
  border-radius: var(--radius-full);
}

.progress-line {
  position: absolute;
  top: 20px;
  left: 0;
  height: 3px;
  background: var(--accent-gold);
  transition: width var(--transition-base);
  z-index: -1;
  border-radius: var(--radius-full);
}

.step-point {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 80px;
}

.step-num {
  width: 40px;
  height: 40px;
  background: var(--gray-800);
  border: 2px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-weight: var(--font-bold);
  font-size: var(--text-sm);
  transition: all var(--transition-base);
}

.step-text {
  font-size: var(--text-xs);
  margin-top: var(--space-2);
  font-weight: var(--font-semibold);
  color: rgba(255, 255, 255, 0.5);
  transition: color var(--transition-base);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.step-point.active .step-num {
  border-color: var(--accent-gold);
  background: var(--primary-navy);
  color: var(--accent-gold);
  box-shadow: 0 0 20px rgba(245, 158, 11, 0.3);
}

.step-point.active .step-text {
  color: var(--accent-gold);
}

.step-point.completed .step-num {
  background: var(--accent-gold);
  border-color: var(--accent-gold);
  color: var(--primary-navy);
}

.step-point.completed .step-text {
  color: var(--white);
}

/* Step Content */
.step-content {
  animation: fadeIn 0.3s ease forwards;
}

.step-section-title {
  font-family: var(--font-display);
  font-weight: var(--font-bold);
  font-size: var(--text-xl);
  color: var(--accent-gold);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: var(--space-3);
}

/* Form Elements - Override global for dark modal */
.input-group {
  position: relative;
  display: flex;
  width: 100%;
}

.input-group-text {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-base);
  color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  white-space: nowrap;
  flex-shrink: 0;
}

.input-group .input-icon {
  position: static;
  transform: none;
  color: rgba(255, 255, 255, 0.4);
}

.input-group .form-control {
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: var(--white);
  padding: var(--space-3) var(--space-4);
}

.input-group .form-control::placeholder {
  color: rgba(255, 255, 255, 0.35);
}

.input-group .form-control:focus {
  border-color: var(--accent-gold);
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.15);
  background: rgba(255, 255, 255, 0.08);
}

.input-group .form-control.error {
  border-color: var(--error);
}

.input-group .form-control.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
}

.input-group .form-select {
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.15) !important;
  color: var(--white) !important;
  padding-right: var(--space-10) !important;
}

.input-group .form-select option {
  background: var(--primary-navy);
  color: var(--white);
}

.textarea-field {
  min-height: 100px;
  resize: vertical;
}

/* Age Selector Grid */
.age-selector-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(85px, 1fr));
  gap: var(--space-3);
}

.age-card-btn {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--white);
  border-radius: var(--radius-lg);
  padding: var(--space-4) var(--space-2);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all var(--transition-fast);
}

.age-card-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

.age-card-btn.selected {
  background: rgba(245, 158, 11, 0.15);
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
  font-size: var(--text-lg);
  line-height: 1;
}

.age-sub-desc {
  font-size: var(--text-xs);
  opacity: 0.75;
  margin-top: var(--space-1);
  text-align: center;
  line-height: 1.2;
}

/* Footer Navigation */
.modal-footer-nav {
  padding-top: var(--space-5);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.modal-footer-nav .btn {
  flex: 0 0 auto;
}

/* Success Screen */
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
  color: var(--white);
  letter-spacing: 0.02em;
  font-size: var(--text-2xl);
  margin-top: var(--space-4);
}

.success-subtitle {
  font-size: var(--text-lg);
  line-height: var(--leading-relaxed);
  max-width: 480px;
  margin: var(--space-5) auto 0;
  color: rgba(255, 255, 255, 0.75) !important;
}

/* Alert */
.alert {
  background: rgba(239, 68, 68, 0.1);
  border: none;
  border-left: 4px solid var(--error);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  color: var(--error-light);
  font-size: var(--text-sm);
}

/* Responsive */
@media (max-width: 576px) {
  .registration-modal-card {
    padding: var(--space-5);
    border-radius: var(--radius-xl);
  }

  .form-main-title { font-size: var(--text-xl); }

  .age-selector-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .modal-footer-nav {
    flex-direction: column;
  }

  .modal-footer-nav .ms-auto {
    margin-left: 0 !important;
    width: 100%;
  }

  .modal-footer-nav .btn {
    width: 100%;
    justify-content: center;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .registration-modal-card,
  .modal-overlay,
  .success-icon {
    animation: none !important;
  }
}
</style>