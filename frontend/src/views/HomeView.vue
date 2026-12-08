
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useDoctorsStore } from '../stores/doctors'
import DoctorCard from '../components/DoctorCard.vue'

// Search and filter state
const searchQuery = ref('')
const selectedSpecialty = ref('All specialties')

// Shared Pinia store
const doctorsStore = useDoctorsStore()

// Get specialty options from the doctors in our store
const specialties = computed(() => {
  const names = doctorsStore.doctors.map(
    (doctor) => doctor.specialty
  )

  return ['All specialties', ...new Set(names)]
})

// Filter doctors by name and specialty
const filteredDoctors = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()

  return doctorsStore.doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialty.toLowerCase().includes(query)

    const matchesSpecialty =
      selectedSpecialty.value === 'All specialties' ||
      doctor.specialty === selectedSpecialty.value

    return matchesSearch && matchesSpecialty
  })
})

// Reset both filters
function clearFilters() {
  searchQuery.value = ''
  selectedSpecialty.value = 'All specialties'
}

// Load doctors when page first appears
onMounted(() => {
  if (doctorsStore.status === 'idle') {
    void doctorsStore.fetchDoctors()
  }
})
</script>

<template>
  <main class="home-page">

    <!-- HERO SECTION -->
    <section class="hero">
      <div class="hero-content">
        <span class="hero-label">
          YOUR HEALTH, OUR PRIORITY
        </span>

        <h1>
          Find the Right Doctor
          <span>for Your Health.</span>
        </h1>

        <p>
          Discover trusted medical specialists,
          explore their profiles, and book appointments
          at your convenience.
        </p>

        <a href="#doctors" class="hero-button">
          Explore Doctors
          <span aria-hidden="true">→</span>
        </a>

        <div class="hero-note">
          <span class="note-icon" aria-hidden="true">✓</span>
          Simple and convenient appointment booking
        </div>
      </div>

      <!-- Right Hero Illustration -->
      <div class="hero-visual" aria-hidden="true">
        <div class="care-card">

          <div class="care-card-header">
            <div class="care-icon">+</div>

            <div>
              <h3>Better Care Starts Here</h3>
              <p>Your healthcare, made simple.</p>
            </div>
          </div>

          <div class="care-divider"></div>

          <div class="care-step">
            <span class="step-number">01</span>
            <div>
              <strong>Find a Specialist</strong>
              <p>Explore doctors by specialty.</p>
            </div>
          </div>

          <div class="care-step">
            <span class="step-number">02</span>
            <div>
              <strong>Choose Your Time</strong>
              <p>Select an available appointment.</p>
            </div>
          </div>

          <div class="care-step">
            <span class="step-number">03</span>
            <div>
              <strong>Manage Your Visit</strong>
              <p>View your appointment details.</p>
            </div>
          </div>

          <div class="care-card-footer">
            <span class="status-dot"></span>
            Your care, your schedule
          </div>

        </div>
      </div>
    </section>

    <!-- DOCTORS SECTION -->
    <section id="doctors" class="doctors-section">

      <!-- Section Heading -->
      <div class="section-heading">
        <div>
          <span class="section-label">
            FIND YOUR SPECIALIST
          </span>

          <h2>Explore Our Doctors</h2>

          <p>
            Find the right healthcare professional
            for your needs.
          </p>
        </div>
      </div>

      <!-- Search and Specialty Filters -->
      <div class="filters-panel">

        <div class="search-group">
          <label for="doctor-search">
            Search Doctors
          </label>

          <div class="search-input-wrapper">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              id="doctor-search"
              v-model="searchQuery"
              type="search"
              placeholder="Search by name or specialty..."
              autocomplete="off"
            />
          </div>
        </div>

        <!-- Specialty Filter -->
        <div class="specialty-group">
          <p class="filter-label">
            Filter by Specialty
          </p>

          <div
            class="specialty-options"
            aria-label="Filter doctors by specialty"
          >
            <button
              v-for="specialty in specialties"
              :key="specialty"
              type="button"
              class="specialty-button"
              :class="{
                active: selectedSpecialty === specialty
              }"
              :aria-pressed="
                selectedSpecialty === specialty
              "
              @click="selectedSpecialty = specialty"
            >
              {{ specialty }}
            </button>
          </div>
        </div>

      </div>

      <!-- LOADING STATE -->
      <div
        v-if="
          doctorsStore.status === 'loading' ||
          doctorsStore.status === 'idle'
        "
        class="state-box"
        role="status"
      >
        <div class="loading-spinner"></div>
        <h3>Finding your doctors...</h3>
        <p>Loading available medical specialists.</p>
      </div>

      <!-- ERROR STATE -->
      <div
        v-else-if="doctorsStore.status === 'error'"
        class="state-box"
      >
        <div class="state-icon">!</div>

        <h3>Unable to Load Doctors</h3>

        <p role="alert">
          {{ doctorsStore.error }}
        </p>

        <button
          type="button"
          class="retry-button"
          @click="doctorsStore.fetchDoctors()"
        >
          Try Again
        </button>
      </div>

      <!-- SUCCESS STATE -->
      <div v-else-if="doctorsStore.status === 'success'">

        <!-- Result Count -->
        <div class="results-header">
          <p class="results-count">
            Showing
            <strong>{{ filteredDoctors.length }}</strong>
            of
            <strong>{{ doctorsStore.doctors.length }}</strong>
            doctors
          </p>

          <button
            v-if="
              searchQuery ||
              selectedSpecialty !== 'All specialties'
            "
            type="button"
            class="clear-button"
            @click="clearFilters"
          >
            Clear Filters
          </button>
        </div>

        <!-- Doctor Cards -->
        <div
          v-if="filteredDoctors.length > 0"
          class="doctors-grid"
        >
          <DoctorCard
            v-for="doctor in filteredDoctors"
            :key="doctor.id"
            :id="doctor.id"
            :name="doctor.name"
            :specialty="doctor.specialty"
          />
        </div>

        <!-- EMPTY STATE -->
        <div v-else class="state-box">
          <div class="state-icon search-icon">⌕</div>

          <h3>No Doctors Found</h3>

          <p>
            We couldn't find doctors matching your search.
            Try another name or specialty.
          </p>

          <button
            type="button"
            class="retry-button"
            @click="clearFilters"
          >
            Clear Filters
          </button>
        </div>

      </div>

    </section>
  </main>
</template>

<style scoped>
/* Page */
.home-page {
  color: #17213c;
}

/* HERO SECTION */
.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 40px;

  min-height: 430px;
  padding: 56px 60px;

  background: linear-gradient(
    120deg,
    #0b1752 0%,
    #14276c 100%
  );

  border-radius: 20px;
  overflow: hidden;
}

/* Decorative background */
.hero::before {
  content: '';
  position: absolute;
  width: 420px;
  height: 420px;
  right: -170px;
  top: -190px;

  border-radius: 50%;
  background: rgba(255, 255, 255, 0.04);
  pointer-events: none;
}

.hero::after {
  content: '';
  position: absolute;
  width: 300px;
  height: 300px;
  bottom: -200px;
  right: 25%;

  border-radius: 50%;
  background: rgba(139, 169, 255, 0.06);
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-label {
  display: inline-block;
  color: #c9d5ff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.8px;
  margin-bottom: 20px;
}

.hero h1 {
  color: #ffffff;
  font-size: clamp(34px, 3.7vw, 52px);
  line-height: 1.17;
  letter-spacing: -1.3px;
  margin: 0 0 22px;
  max-width: 600px;
}

.hero h1 span {
  color: #b7c9ff;
}

.hero-content > p {
  color: #dee6ff;
  font-size: 16px;
  line-height: 1.85;
  max-width: 500px;
  margin: 0 0 30px;
}

.hero-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 16px;

  padding: 14px 24px;

  border-radius: 10px;
  background: #ffffff;
  color: #0b1752;

  font-size: 15px;
  font-weight: 700;
  text-decoration: none;

  transition:
    transform 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
}

.hero-button:hover {
  background: #edf2ff;
  color: #0b1752;
  text-decoration: none;
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
}

.hero-note {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 22px;

  color: #dce5ff;
  font-size: 13px;
}

.note-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;

  color: #0b1752;
  background: #c7d6ff;
  border-radius: 50%;
  font-weight: 800;
  font-size: 12px;
}

/* HERO VISUAL */
.hero-visual {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.care-card {
  width: 100%;
  max-width: 390px;
  padding: 28px;

  background: #ffffff;
  border: 1px solid #e7edff;
  border-radius: 18px;

  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.18);
  transform: rotate(1deg);
}

.care-card-header {
  display: flex;
  align-items: center;
  gap: 14px;
}

.care-icon {
  display: flex;
  justify-content: center;
  align-items: center;

  width: 46px;
  height: 46px;
  border-radius: 12px;

  background: #edf2ff;
  color: #0b1752;
  font-size: 30px;
  font-weight: 700;
}

.care-card-header h3 {
  font-size: 16px;
  margin: 0 0 5px;
  color: #0b1752;
}

.care-card-header p {
  margin: 0;
  font-size: 12px;
  color: #64748b;
}

.care-divider {
  height: 1px;
  background: #e8edf5;
  margin: 24px 0;
}

.care-step {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 23px;
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 40px;
  height: 40px;
  flex-shrink: 0;

  background: #edf2ff;
  color: #0b1752;

  border-radius: 10px;
  font-weight: 800;
  font-size: 13px;
}

.care-step strong {
  display: block;
  color: #0b1752;
  font-size: 14px;
}

.care-step p {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 12px;
}

.care-card-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 13px 15px;

  background: #f3f7ff;
  color: #0b1752;
  border-radius: 9px;

  font-size: 12px;
  font-weight: 600;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4d78dd;
}

/* DOCTORS SECTION */
.doctors-section {
  padding: 55px 0 45px;
  scroll-margin-top: 24px;
}

.section-label {
  color: #3755a7;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.4px;
}

.section-heading h2 {
  color: #0b1752;
  font-size: 32px;
  margin: 10px 0;
  letter-spacing: -0.6px;
}

.section-heading p {
  color: #64748b;
  font-size: 15px;
  margin: 0;
}

/* FILTERS */
.filters-panel {
  margin-top: 30px;
  padding: 26px;

  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 5px 22px rgba(11, 23, 82, 0.06);
}

.search-group label,
.filter-label {
  display: block;
  color: #17213c;
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 12px;
}

.search-input-wrapper {
  position: relative;
  max-width: 640px;
}

.search-input-wrapper svg {
  position: absolute;
  top: 50%;
  left: 17px;

  transform: translateY(-50%);
  width: 20px;
  height: 20px;

  color: #64748b;
  pointer-events: none;
}

.search-input-wrapper input {
  width: 100%;
  height: 52px;
  padding: 0 18px 0 48px;

  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #ffffff;

  color: #17213c;
  font-size: 15px;
  font-family: inherit;
}

.search-input-wrapper input:focus {
  outline: none;
  border-color: #0b1752;
  box-shadow: 0 0 0 3px rgba(11, 23, 82, 0.1);
}

.specialty-group {
  margin-top: 25px;
}

.specialty-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.specialty-button {
  padding: 10px 17px;

  border: 1px solid #dbe3f0;
  border-radius: 999px;
  background: #f8faff;
  color: #475569;

  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.specialty-button:hover {
  border-color: #0b1752;
  color: #0b1752;
}

.specialty-button.active {
  background: #0b1752;
  border-color: #0b1752;
  color: #ffffff;
}

/* RESULTS */
.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  margin: 30px 0 20px;
}

.results-count {
  color: #64748b;
  font-size: 14px;
  margin: 0;
}

.results-count strong {
  color: #0b1752;
}

.clear-button {
  padding: 8px 12px;

  background: transparent;
  color: #3158b5;
  border: none;

  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.clear-button:hover {
  text-decoration: underline;
}

/* DOCTOR GRID */
.doctors-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

/* LOADING / EMPTY / ERROR STATES */
.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding: 65px 24px;
  margin-top: 30px;

  border: 1px solid #e2e8f0;
  border-radius: 16px;
  background: #f9fbff;

  text-align: center;
}

.state-box h3 {
  color: #0b1752;
  margin: 15px 0 8px;
  font-size: 21px;
}

.state-box p {
  color: #64748b;
  max-width: 400px;
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
}

.state-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 54px;
  height: 54px;

  border-radius: 14px;
  background: #edf2ff;
  color: #0b1752;

  font-size: 28px;
  font-weight: 800;
}

.search-icon {
  font-size: 38px;
}

.retry-button {
  margin-top: 22px;
  padding: 12px 22px;

  border: none;
  border-radius: 9px;
  background: #0b1752;
  color: #ffffff;

  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.retry-button:hover {
  background: #172776;
}

.loading-spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #d9e3ff;
  border-top-color: #0b1752;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loading-spinner {
    animation: none;
  }
}

/* TABLET */
@media (max-width: 1000px) {
  .hero {
    padding: 45px 36px;
    gap: 25px;
  }

  .care-card {
    padding: 22px;
  }

  .doctors-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* MOBILE */
@media (max-width: 750px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 42px 26px;
  }

  .hero-visual {
    display: none;
  }

  .hero h1 {
    font-size: 36px;
  }

  .hero-content > p {
    font-size: 15px;
  }

  .doctors-section {
    padding-top: 40px;
  }

  .section-heading h2 {
    font-size: 28px;
  }

  .filters-panel {
    padding: 20px;
  }

  .doctors-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 380px) {
  .hero {
    padding: 35px 20px;
  }

  .hero h1 {
    font-size: 30px;
  }

  .specialty-button {
    padding: 9px 12px;
  }
}
</style>
