
<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

// Temporary roles for UI preview
type UserRole = 'guest' | 'patient' | 'doctor' | 'admin'

// Default role
const previewRole = ref<UserRole>('guest')

const router = useRouter()

// Navigate when the preview role changes
watch(previewRole, (role) => {
  if (role === 'doctor') {
    void router.push('/doctor/dashboard')
  } else if (role === 'patient') {
    void router.push('/my-appointments')
  } else {
    void router.push('/')
  }
})
</script>

<template>
  <header class="navbar">

    <!-- MediBook Logo -->
    <RouterLink to="/" class="logo">
      <span class="logo-icon" aria-hidden="true">+</span>
      <span>MediBook</span>
    </RouterLink>

    <div class="navbar-right">

      <!-- Main Navigation -->
      <nav class="nav-links" aria-label="Main navigation">

        <!-- Guest & Patient -->
        <RouterLink
          v-if="previewRole === 'guest' || previewRole === 'patient'"
          to="/"
        >
          Find Doctors
        </RouterLink>

        <!-- Guest Navigation -->
        <template v-if="previewRole === 'guest'">
          <RouterLink to="/login">
            Log In
          </RouterLink>

          <RouterLink
            to="/register"
            class="register-link"
          >
            Register
          </RouterLink>
        </template>

        <!-- Patient Navigation -->
        <template v-if="previewRole === 'patient'">
          <RouterLink to="/my-appointments">
            My Appointments
          </RouterLink>
        </template>

        <!-- Doctor Navigation -->
        <template v-if="previewRole === 'doctor'">
          <RouterLink to="/doctor/dashboard">
            Doctor Dashboard
          </RouterLink>

          <RouterLink to="/doctor/availability">
            Manage Availability
          </RouterLink>
        </template>

        <!-- Admin Navigation -->
        <template v-if="previewRole === 'admin'">
          <span class="coming-soon">
            Admin Dashboard (Coming Soon)
          </span>
        </template>

      </nav>

      <!-- Temporary Role Selector -->
      <div class="role-preview">
        <label for="role-selector">
          Preview Role
        </label>

        <select
          id="role-selector"
          v-model="previewRole"
        >
          <option value="guest">Guest</option>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
          <option value="admin">Admin</option>
        </select>
      </div>

    </div>
  </header>
</template>

<style scoped>
/* Main Navbar */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;

  padding: 18px 32px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
}

/* MediBook Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 10px;

  color: #0b1752;
  font-size: 26px;
  font-weight: 800;
  text-decoration: none;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 36px;
  height: 36px;
  border-radius: 8px;

  background: #0b1752;
  color: #ffffff;

  font-size: 29px;
  font-weight: 800;
  line-height: 1;
}

/* Right Side */
.navbar-right {
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
}

/* Navigation Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.nav-links a {
  color: #334155;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;

  transition: color 0.2s ease;
}

.nav-links a:hover,
.nav-links a.router-link-exact-active {
  color: #0b1752;
}

/* Register Button */
.nav-links .register-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 11px 22px;
  border-radius: 9px;

  background: #0b1752;
  color: #ffffff;

  font-size: 14px;
  font-weight: 600;

  transition:
    background 0.2s ease,
    transform 0.2s ease;
}

.nav-links .register-link:hover,
.nav-links .register-link.router-link-exact-active {
  background: #172776;
  color: #ffffff;
  transform: translateY(-2px);
}

/* Admin Placeholder */
.coming-soon {
  color: #64748b;
  font-size: 13px;
}

/* Temporary Role Preview */
.role-preview {
  display: flex;
  align-items: center;
  gap: 10px;

  padding-left: 20px;
  border-left: 1px solid #e2e8f0;
}

.role-preview label {
  color: #64748b;
  font-size: 12px;
  white-space: nowrap;
}

.role-preview select {
  padding: 9px 12px;

  background: #ffffff;
  color: #0b1752;

  border: 1px solid #cbd5e1;
  border-radius: 8px;

  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.role-preview select:focus {
  outline: none;
  border-color: #0b1752;
  box-shadow: 0 0 0 3px rgba(11, 23, 82, 0.1);
}

/* Responsive Navbar */
@media (max-width: 768px) {
  .navbar {
    padding: 16px;
  }

  .navbar-right {
    width: 100%;
    justify-content: space-between;
    gap: 18px;
  }

  .nav-links {
    gap: 16px;
  }

  .role-preview {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 480px) {
  .logo {
    font-size: 23px;
  }

  .nav-links {
    gap: 14px;
  }

  .nav-links .register-link {
    padding: 9px 16px;
  }
}
</style>
