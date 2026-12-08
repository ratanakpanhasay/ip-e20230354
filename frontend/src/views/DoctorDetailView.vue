
<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useDoctorsStore } from '../stores/doctors'
import BookingForm from '../components/BookingForm.vue'

// Current route
const route = useRoute()

// Shared Pinia store
const doctorsStore = useDoctorsStore()

// Get doctor ID from URL
const doctorId = computed(() => Number(route.params.id))

// Find doctor from store
const doctor = computed(() => {
  return doctorsStore.doctors.find(
    (item) => item.id === doctorId.value
  )
})

// Generate doctor's initials
const initials = computed(() => {
  if (!doctor.value) return 'MD'

  const name = doctor.value.name
    .replace(/^Dr\.?\s*/i, '')
    .trim()

  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'MD'
  )
})

// Load doctors if not already loaded
onMounted(() => {
  if (doctorsStore.status === 'idle') {
    void doctorsStore.fetchDoctors()
  }
})
</script>

<template>
  <main class="profile-page">

    <!-- BACK BUTTON -->
    <RouterLink to="/" class="back-link">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>

      <span>Back to Doctors</span>
    </RouterLink>

    <!-- LOADING STATE -->
    <div
      v-if="
        doctorsStore.status === 'idle' ||
        doctorsStore.status === 'loading'
      "
      class="page-state"
      role="status"
    >
      <div class="loading-spinner"></div>

      <h2>Loading Doctor Profile</h2>

      <p>Getting the doctor's information.</p>
    </div>

    <!-- ERROR STATE -->
    <div
      v-else-if="doctorsStore.status === 'error'"
      class="page-state"
    >
      <div class="state-icon">!</div>

      <h2>Unable to Load Doctor</h2>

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

    <!-- DOCTOR PROFILE -->
    <template v-else-if="doctor">

      <!-- PAGE HEADING -->
      <div class="page-heading">
        <span class="eyebrow">
          DOCTOR PROFILE
        </span>

        <h1>Meet Your Doctor</h1>

        <p>
          Learn about your specialist and
          schedule your next appointment.
        </p>
      </div>

      <!-- TWO-COLUMN LAYOUT -->
      <div class="profile-layout">

        <!-- LEFT: DOCTOR INFORMATION -->
        <section
          class="profile-card"
          aria-label="Doctor information"
        >

          <!-- Profile Banner -->
          <div class="profile-banner">
            <div class="banner-circle"></div>

            <span class="banner-label">
              MEDIBOOK SPECIALIST
            </span>
          </div>

          <!-- Doctor Avatar -->
          <div class="avatar-wrapper">
            <div
              class="doctor-avatar"
              aria-hidden="true"
            >
              {{ initials }}
            </div>
          </div>

          <!-- Profile Content -->
          <div class="profile-content">

            <!-- Name and Specialty -->
            <div class="doctor-identity">

              <h2>{{ doctor.name }}</h2>

              <div class="specialty-badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 3v5a6 6 0 0 0 12 0V3" />
                  <path d="M6 3H4v3h2M18 3h2v3h-2" />
                  <path d="M12 14v2a5 5 0 0 0 10 0v-2" />
                  <circle cx="22" cy="12" r="1" />
                </svg>

                <span>{{ doctor.specialty }}</span>
              </div>

            </div>

            <div class="content-divider"></div>

            <!-- About Specialist -->
            <div class="about-section">

              <h3>About This Specialist</h3>

              <p>
                Schedule a consultation with
                {{ doctor.name }} through MediBook.
                Choose a suitable date and available
                time using the appointment form.
              </p>

            </div>

            <!-- Booking Instructions -->
            <div class="booking-guide">

              <h3>How to Book</h3>

              <div class="guide-step">
                <div class="step-icon">1</div>

                <div>
                  <strong>Choose a Date</strong>
                  <p>
                    Select your preferred appointment day.
                  </p>
                </div>
              </div>

              <div class="guide-step">
                <div class="step-icon">2</div>

                <div>
                  <strong>Select a Time</strong>
                  <p>
                    Choose from the available time slots.
                  </p>
                </div>
              </div>

              <div class="guide-step">
                <div class="step-icon">3</div>

                <div>
                  <strong>Confirm Your Booking</strong>
                  <p>
                    Complete the appointment form.
                  </p>
                </div>
              </div>

            </div>

            <!-- Book Now Button -->
            <a
              href="#booking"
              class="book-now-button"
            >
              <span>Book an Appointment</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </a>

          </div>
        </section>

        <!-- RIGHT: BOOKING PANEL -->
        <section
          id="booking"
          class="booking-panel"
          aria-label="Appointment booking"
        >

          <!-- Booking Header -->
          <div class="booking-header">

            <div class="calendar-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="16"
                  rx="2"
                />
                <path d="M7 3v4M17 3v4M3 10h18" />
                <path d="m9 16 2 2 4-4" />
              </svg>
            </div>

            <div class="booking-heading">
              <span class="booking-label">
                APPOINTMENT BOOKING
              </span>

              <h2>Schedule a Visit</h2>

              <p>
                Select your preferred date and time.
              </p>
            </div>

          </div>

          <div class="booking-divider"></div>

          <!-- Existing Functional Booking Form -->
          <div class="booking-form-wrapper">
            <BookingForm :doctor-id="doctor.id" />
          </div>

          <!-- Appointments Navigation -->
          <div class="booking-footer">

            <span>
              Already booked an appointment?
            </span>

            <RouterLink
              to="/my-appointments"
              class="appointments-link"
            >
              View My Appointments

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </RouterLink>

          </div>

        </section>

      </div>
    </template>

    <!-- DOCTOR NOT FOUND -->
    <div
      v-else-if="doctorsStore.status === 'success'"
      class="page-state"
    >
      <div class="state-icon">?</div>

      <h2>Doctor Not Found</h2>

      <p>
        We couldn't find the doctor you're looking for.
      </p>

      <RouterLink
        to="/"
        class="retry-button"
      >
        Explore Doctors
      </RouterLink>
    </div>

  </main>
</template>

<style scoped>

/* ===================================
   PAGE & FONT
=================================== */

.profile-page {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 28px 70px;

  font-family:
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Arial,
    sans-serif;

  font-weight: 400;
  letter-spacing: normal;
  color: #17213c;
}

/* ===================================
   BACK TO DOCTORS BUTTON
=================================== */

.back-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;

  margin-bottom: 38px;
  padding: 13px 20px;

  background: #eef3ff;
  color: #0b1752;

  border: 1px solid #d8e2ff;
  border-radius: 10px;

  font-size: 16px;
  font-weight: 650;
  line-height: 1.4;
  text-decoration: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.back-link svg {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.back-link:hover {
  background: #dce7ff;
  border-color: #b9caff;
  color: #0b1752;
  text-decoration: none;
}

.back-link:focus-visible {
  outline: 3px solid #8094ff;
  outline-offset: 3px;
}

/* ===================================
   PAGE HEADING
=================================== */

.page-heading {
  margin-bottom: 32px;
}

.eyebrow {
  color: #3556ae;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 1.5px;
}

.page-heading h1 {
  margin: 12px 0 12px;

  color: #0b1752;
  font-size: clamp(30px, 3vw, 38px);
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: -0.8px;
}

.page-heading p {
  margin: 0;

  color: #64748b;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.7;
}

/* ===================================
   TWO-COLUMN LAYOUT
=================================== */

.profile-layout {
  display: grid;

  grid-template-columns:
    minmax(0, 0.88fr)
    minmax(0, 1.12fr);

  gap: 28px;
  align-items: start;
}

/* ===================================
   SHARED CARDS
=================================== */

.profile-card,
.booking-panel {
  min-width: 0;

  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  overflow: hidden;

  box-shadow: 0 6px 25px rgba(11, 23, 82, 0.07);
}

/* ===================================
   PROFILE BANNER
=================================== */

.profile-banner {
  position: relative;

  height: 150px;
  padding: 24px 28px;

  background: linear-gradient(
    120deg,
    #0b1752,
    #263e91
  );

  overflow: hidden;
}

.banner-circle {
  position: absolute;

  width: 270px;
  height: 270px;

  top: -150px;
  right: -90px;

  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
}

.banner-label {
  position: relative;
  z-index: 1;

  color: #d1ddff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.3px;
}

/* ===================================
   DOCTOR AVATAR
=================================== */

.avatar-wrapper {
  position: relative;

  display: flex;
  justify-content: center;

  margin-top: -59px;
}

.doctor-avatar {
  position: relative;
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 112px;
  height: 112px;

  border: 6px solid #ffffff;
  border-radius: 50%;

  background: #edf2ff;
  color: #0b1752;

  font-size: 35px;
  font-weight: 700;
  letter-spacing: 1px;

  box-shadow: 0 8px 20px rgba(11, 23, 82, 0.12);
}

/* ===================================
   PROFILE CONTENT
=================================== */

.profile-content {
  padding: 20px 32px 32px;
}

.doctor-identity {
  text-align: center;
}

.doctor-identity h2 {
  margin: 0 0 16px;

  color: #0b1752;
  font-size: 27px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.4px;
}

/* ===================================
   SPECIALTY BADGE
=================================== */

.specialty-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;

  max-width: 100%;
  padding: 10px 17px;

  border: 1px solid #dbe5ff;
  border-radius: 999px;

  background: #f0f5ff;
  color: #29448c;

  font-size: 14px;
  font-weight: 550;
}

.specialty-badge svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

/* ===================================
   DIVIDER
=================================== */

.content-divider {
  height: 1px;
  margin: 30px 0;
  background: #e8edf5;
}

/* ===================================
   ABOUT SECTION
=================================== */

.about-section h3,
.booking-guide h3 {
  margin: 0 0 14px;

  color: #0b1752;
  font-size: 17px;
  font-weight: 650;
}

.about-section p {
  margin: 0;

  color: #64748b;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.9;
}

/* ===================================
   BOOKING GUIDE
=================================== */

.booking-guide {
  margin-top: 30px;
}

.guide-step {
  display: flex;
  align-items: flex-start;
  gap: 14px;

  margin-top: 18px;
}

.step-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;
  flex-shrink: 0;

  border-radius: 10px;

  background: #eef3ff;
  color: #0b1752;

  font-size: 14px;
  font-weight: 700;
}

.guide-step strong {
  display: block;

  color: #17213c;
  font-size: 14px;
  font-weight: 650;
  margin-bottom: 5px;
}

.guide-step p {
  margin: 0;

  color: #64748b;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
}

/* ===================================
   BOOK NOW BUTTON
=================================== */

.book-now-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  width: 100%;
  margin-top: 34px;
  padding: 15px 20px;

  background: #0b1752;
  color: #ffffff;

  border-radius: 10px;

  font-size: 14px;
  font-weight: 650;
  text-decoration: none;

  transition:
    background 0.2s ease,
    transform 0.2s ease;
}

.book-now-button svg {
  width: 18px;
  height: 18px;
}

.book-now-button:hover {
  background: #1c2d79;
  color: #ffffff;
  text-decoration: none;
  transform: translateY(-2px);
}

/* ===================================
   BOOKING PANEL
=================================== */

.booking-panel {
  padding: 32px;
  scroll-margin-top: 25px;
}

.booking-header {
  display: flex;
  align-items: center;
  gap: 17px;
}

.booking-heading {
  min-width: 0;
}

.calendar-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 55px;
  height: 55px;

  border-radius: 13px;

  background: #edf2ff;
  color: #0b1752;
}

.calendar-icon svg {
  width: 27px;
  height: 27px;
}

.booking-label {
  color: #3556ae;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 1.3px;
}

.booking-header h2 {
  margin: 6px 0;

  color: #0b1752;
  font-size: 23px;
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.4px;
}

.booking-header p {
  margin: 0;

  color: #64748b;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
}

.booking-divider {
  height: 1px;
  margin: 26px 0;

  background: #e8edf5;
}

/* Existing booking component */
.booking-form-wrapper {
  min-width: 0;
}

/* ===================================
   BOOKING FOOTER
=================================== */

.booking-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  margin-top: 32px;
  padding-top: 25px;

  border-top: 1px solid #e8edf5;

  text-align: center;
}

.booking-footer > span {
  color: #64748b;
  font-size: 13px;
}

.appointments-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  color: #2449ac;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
}

.appointments-link svg {
  width: 17px;
  height: 17px;
}

.appointments-link:hover {
  color: #0b1752;
  text-decoration: underline;
}

/* ===================================
   LOADING / ERROR / NOT FOUND
=================================== */

.page-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  min-height: 320px;
  padding: 50px 25px;

  background: #f9fbff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;

  text-align: center;
}

.page-state h2 {
  margin: 17px 0 10px;

  color: #0b1752;
  font-size: 24px;
  font-weight: 650;
}

.page-state p {
  max-width: 430px;
  margin: 0;

  color: #64748b;
  font-size: 14px;
  line-height: 1.7;
}

.state-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 58px;
  height: 58px;

  border-radius: 15px;
  background: #edf2ff;
  color: #0b1752;

  font-size: 30px;
  font-weight: 700;
}

.retry-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  margin-top: 23px;
  padding: 12px 25px;

  border: none;
  border-radius: 10px;

  background: #0b1752;
  color: #ffffff;

  font: inherit;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  cursor: pointer;
}

.retry-button:hover {
  background: #1c2d79;
  color: #ffffff;
  text-decoration: none;
}

.loading-spinner {
  width: 40px;
  height: 40px;

  border: 4px solid #dce5ff;
  border-top-color: #0b1752;
  border-radius: 50%;

  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ===================================
   TABLET
=================================== */

@media (max-width: 1000px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }
}

/* ===================================
   MOBILE
=================================== */

@media (max-width: 600px) {
  .profile-page {
    padding: 24px 16px 50px;
  }

  .back-link {
    padding: 12px 16px;
    font-size: 15px;
  }

  .page-heading h1 {
    font-size: 30px;
  }

  .profile-content,
  .booking-panel {
    padding: 24px 20px;
  }

  .doctor-identity h2 {
    font-size: 24px;
  }

  .booking-header h2 {
    font-size: 21px;
  }

  .profile-layout {
    gap: 22px;
  }
}

/* ===================================
   ACCESSIBILITY
=================================== */

@media (prefers-reduced-motion: reduce) {
  .loading-spinner {
    animation: none;
  }

  .book-now-button,
  .back-link {
    transition: none;
  }
}

</style>
