
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

// Props received from HomeView.vue
const props = defineProps<{
  id: number
  name: string
  specialty: string
}>()

// Generate initials for the avatar
const initials = computed(() => {
  const cleanName = props.name
    .replace(/^Dr\.?\s*/i, '')
    .trim()

  return cleanName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
})
</script>

<template>
  <article class="doctor-card">

    <!-- Card Header -->
    <div class="card-header">
      <div class="header-decoration"></div>

      <!-- Doctor Avatar -->
      <div class="doctor-avatar" aria-hidden="true">
        {{ initials || 'MD' }}
      </div>
    </div>

    <!-- Doctor Information -->
    <div class="card-content">

      <div class="doctor-info">
        <h3>{{ name }}</h3>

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

          <span>{{ specialty }}</span>
        </div>
      </div>

      <div class="card-divider"></div>

      <!-- Profile Link -->
      <RouterLink
        :to="`/doctors/${id}`"
        class="profile-button"
        :aria-label="`View profile of ${name}`"
      >
        <span>View Profile</span>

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
  </article>
</template>

<style scoped>
/* MAIN CARD */
.doctor-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;

  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  overflow: hidden;

  box-shadow: 0 5px 20px rgba(11, 23, 82, 0.06);

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.doctor-card:hover {
  transform: translateY(-5px);
  border-color: #c4d2f0;
  box-shadow: 0 15px 35px rgba(11, 23, 82, 0.13);
}

/* HEADER */
.card-header {
  position: relative;

  height: 120px;
  flex-shrink: 0;

  display: flex;
  align-items: flex-end;
  justify-content: center;

  background: linear-gradient(
    135deg,
    #eaf1ff 0%,
    #dce8ff 100%
  );
}

/* Decorative circle */
.header-decoration {
  position: absolute;
  top: -65px;
  right: -55px;

  width: 175px;
  height: 175px;

  border-radius: 50%;
  background: rgba(255, 255, 255, 0.38);
}

/* DOCTOR AVATAR */
.doctor-avatar {
  position: relative;
  z-index: 1;

  width: 88px;
  height: 88px;
  margin-bottom: -30px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 5px solid #ffffff;
  border-radius: 50%;

  background: #0b1752;
  color: #ffffff;

  font-size: 26px;
  font-weight: 800;
  letter-spacing: 1px;

  box-shadow: 0 5px 16px rgba(11, 23, 82, 0.15);
}

/* CONTENT */
.card-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 48px 24px 24px;
}

/* DOCTOR INFO */
.doctor-info {
  flex: 1;
  text-align: center;
}

.doctor-info h3 {
  margin: 0 0 14px;

  color: #0b1752;
  font-size: 21px;
  font-weight: 750;
  line-height: 1.35;
}

/* SPECIALTY BADGE */
.specialty-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  max-width: 100%;
  padding: 9px 14px;

  border: 1px solid #e0e9ff;
  border-radius: 999px;

  background: #f0f5ff;
  color: #29448c;

  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}

.specialty-badge svg {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
}

/* DIVIDER */
.card-divider {
  height: 1px;
  margin: 24px 0 20px;
  background: #e8edf5;
}

/* VIEW PROFILE BUTTON */
.profile-button {
  width: 100%;
  min-height: 48px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 12px 20px;

  background: #0b1752;
  color: #ffffff;

  border-radius: 10px;

  font-size: 14px;
  font-weight: 700;
  text-align: center;
  text-decoration: none;

  transition:
    background 0.2s ease,
    gap 0.2s ease;
}

.profile-button svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.profile-button:hover {
  background: #172776;
  color: #ffffff;
  gap: 17px;
  text-decoration: none;
}

.profile-button:focus-visible {
  outline: 3px solid #8094ff;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .doctor-card,
  .profile-button {
    transition: none;
  }

  .doctor-card:hover {
    transform: none;
  }
}

/* MOBILE */
@media (max-width: 600px) {
  .card-content {
    padding: 46px 20px 22px;
  }

  .doctor-info h3 {
    font-size: 20px;
  }
}
</style>
