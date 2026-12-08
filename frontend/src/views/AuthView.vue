
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import authImage from '../assets/auth.jpg'

// Current page
const route = useRoute()
const isRegister = computed(() => route.path === '/register')

// Form state
const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const rememberMe = ref(false)

// Password visibility
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Feedback
const error = ref('')
const message = ref('')

// Reset sensitive data when switching pages
watch(isRegister, () => {
  password.value = ''
  confirmPassword.value = ''
  showPassword.value = false
  showConfirmPassword.value = false
  error.value = ''
  message.value = ''
})

// Form validation (UI preview)
function handleSubmit() {
  error.value = ''
  message.value = ''

  if (isRegister.value && !fullName.value.trim()) {
    error.value = 'Please enter your full name.'
    return
  }

  if (!email.value.trim() || !password.value) {
    error.value = 'Please enter your email and password.'
    return
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email.value)) {
    error.value = 'Please enter a valid email address.'
    return
  }

  if (isRegister.value) {
    if (password.value.length < 8) {
      error.value = 'Password must contain at least 8 characters.'
      return
    }

    if (password.value !== confirmPassword.value) {
      error.value = 'Passwords do not match.'
      return
    }

    message.value =
      'Registration preview only. No account has been created.'
  } else {
    message.value =
      'Login preview only. Authentication is not connected yet.'
  }
}

function handleGoogleLogin() {
  error.value = ''
  message.value = 'Google Sign-In will be connected later.'
}

function handleForgotPassword() {
  error.value = ''
  message.value = 'Password recovery will be connected later.'
}
</script>

<template>
  <main class="auth-page">
    <div class="auth-container">

      <!-- LEFT PANEL -->
      <section class="form-panel">
        <div class="form-content">

          <!-- MediBook Logo -->
          <RouterLink to="/" class="brand">
            <span class="brand-icon" aria-hidden="true">+</span>
            <span>MediBook</span>
          </RouterLink>

          <!-- Heading -->
          <div class="form-heading">
            <h1>
              {{ isRegister ? 'Create an Account' : 'Welcome Back' }}
            </h1>

            <p>
              {{
                isRegister
                  ? 'Join MediBook as a patient'
                  : 'Sign in to your MediBook account'
              }}
            </p>
          </div>

          <!-- Form -->
          <form
            class="auth-form"
            novalidate
            @submit.prevent="handleSubmit"
          >

            <!-- Full Name: Register Only -->
            <div v-if="isRegister" class="input-field">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <circle cx="12" cy="7" r="4" />
                <path d="M4 21v-2a8 8 0 0 1 16 0v2H4Z" />
              </svg>

              <label for="full-name" class="sr-only">
                Full name
              </label>

              <input
                id="full-name"
                v-model.trim="fullName"
                type="text"
                placeholder="Full name"
                autocomplete="name"
              />
            </div>

            <!-- Email -->
            <div class="input-field">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 7 9-7" />
              </svg>

              <label for="auth-email" class="sr-only">
                Email address
              </label>

              <input
                id="auth-email"
                v-model.trim="email"
                type="email"
                placeholder="Email address"
                autocomplete="email"
              />
            </div>

            <!-- Password -->
            <div class="input-field">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <rect x="5" y="10" width="14" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>

              <label for="auth-password" class="sr-only">
                Password
              </label>

              <input
                id="auth-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Password"
                :autocomplete="
                  isRegister ? 'new-password' : 'current-password'
                "
              />

              <button
                type="button"
                class="visibility-button"
                :aria-label="
                  showPassword ? 'Hide password' : 'Show password'
                "
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>

            <!-- Confirm Password: Register Only -->
            <div v-if="isRegister" class="input-field">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <rect x="5" y="10" width="14" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>

              <label for="confirm-password" class="sr-only">
                Confirm password
              </label>

              <input
                id="confirm-password"
                v-model="confirmPassword"
                :type="
                  showConfirmPassword ? 'text' : 'password'
                "
                placeholder="Confirm password"
                autocomplete="new-password"
              />

              <button
                type="button"
                class="visibility-button"
                :aria-label="
                  showConfirmPassword
                    ? 'Hide confirmation password'
                    : 'Show confirmation password'
                "
                @click="
                  showConfirmPassword = !showConfirmPassword
                "
              >
                {{ showConfirmPassword ? 'Hide' : 'Show' }}
              </button>
            </div>

            <!-- Login Options -->
            <div v-if="!isRegister" class="form-options">
              <label class="remember-me">
                <input
                  v-model="rememberMe"
                  type="checkbox"
                />
                Remember me
              </label>

              <button
                type="button"
                class="forgot-button"
                @click="handleForgotPassword"
              >
                Forgot password?
              </button>
            </div>

            <!-- Feedback -->
            <p v-if="error" class="feedback error" role="alert">
              {{ error }}
            </p>

            <p v-if="message" class="feedback info" role="status">
              {{ message }}
            </p>

            <!-- Submit -->
            <button type="submit" class="submit-button">
              {{ isRegister ? 'Register' : 'Log In' }}
            </button>

            <!-- Google Login: Login Only -->
            <template v-if="!isRegister">
              <div class="auth-divider">
                <span>OR CONTINUE WITH</span>
              </div>

              <button
                type="button"
                class="google-button"
                @click="handleGoogleLogin"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="google-icon"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M21.35 12.24c0-.72-.06-1.4-.18-2.06H12v3.9h5.24a4.48 4.48 0 0 1-1.95 2.94v2.45h3.16c1.85-1.71 2.9-4.23 2.9-7.23Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 21.5c2.63 0 4.84-.88 6.45-2.38l-3.16-2.45c-.88.59-2 .94-3.29.94-2.53 0-4.68-1.71-5.45-4.01H3.3v2.53A9.75 9.75 0 0 0 12 21.5Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M6.55 13.6a5.86 5.86 0 0 1 0-3.21V7.86H3.3a9.75 9.75 0 0 0 0 8.28l3.25-2.53Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 6.37c1.39 0 2.63.48 3.6 1.41l2.7-2.7A9.2 9.2 0 0 0 12 2.5a9.75 9.75 0 0 0-8.7 5.36l3.25 2.53c.77-2.3 2.92-4.02 5.45-4.02Z"
                  />
                </svg>

                Continue with Google
              </button>
            </template>

          </form>

          <!-- Footer -->
          <p v-if="isRegister" class="form-footer">
            Already have an account?
            <RouterLink to="/login">Log In</RouterLink>
          </p>

          <p v-else class="form-footer">
            Don't have an account?
            <RouterLink to="/register">Register</RouterLink>
          </p>

        </div>
      </section>

      <!-- RIGHT PANEL: IMAGE -->
      <aside class="photo-panel">
        <img
          :src="authImage"
          alt="Medical professionals"
          class="hero-photo"
        />

        <div class="photo-content">
          <h2>
            Your Health,<br />
            Our Priority
          </h2>

          <p>
            Find trusted doctors, book appointments
            easily, and manage your healthcare
            all in one place.
          </p>

          <div class="accent-line"></div>
        </div>
      </aside>

    </div>
  </main>
</template>

<style scoped>
/* Page */
.auth-page {
  width: 100%;
  max-width: none;
  min-height: 100vh;
  margin: 0;
  padding: 32px 24px;
  background: #ffffff;

  display: flex;
  align-items: center;
  justify-content: center;
}

/* Two-column Container */
.auth-container {
  width: 100%;
  max-width: 1280px;
  min-height: 710px;

  display: grid;
  grid-template-columns: 1fr 1fr;

  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 28px;
  overflow: hidden;

  box-shadow: 0 14px 45px rgba(11, 23, 82, 0.09);
}

/* Left Form Panel */
.form-panel {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
  padding: 45px 52px;
}

.form-content {
  width: 100%;
  max-width: 455px;
}

/* Logo */
.brand {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;

  color: #0b1752;
  font-size: 30px;
  font-weight: 800;
  text-decoration: none;
}

.brand-icon {
  width: 43px;
  height: 43px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 10px;
  background: #0b1752;
  color: #ffffff;

  font-size: 36px;
  line-height: 1;
}

/* Heading */
.form-heading {
  text-align: center;
  margin: 42px 0 34px;
}

.form-heading h1 {
  margin: 0 0 10px;
  color: #0b1752;
  font-size: 34px;
  font-weight: 800;
}

.form-heading p {
  margin: 0;
  color: #64748b;
  font-size: 15px;
}

/* Form */
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

/* Inputs */
.input-field {
  position: relative;
  display: flex;
  align-items: center;
}

.input-field > svg {
  position: absolute;
  left: 16px;
  width: 21px;
  height: 21px;
  color: #0b1752;
  pointer-events: none;
}

.input-field input {
  width: 100%;
  height: 54px;
  padding: 0 68px 0 50px;

  background: #ffffff;
  color: #0b1752;
  border: 1px solid #d5def0;
  border-radius: 10px;

  font: inherit;
  font-size: 15px;
}

.input-field input::placeholder {
  color: #71809b;
}

.input-field input:focus {
  outline: none;
  border-color: #0b1752;
  box-shadow: 0 0 0 3px rgba(11, 23, 82, 0.1);
}

/* Password Toggle */
.visibility-button {
  position: absolute;
  right: 12px;

  padding: 6px;
  border: none;
  background: transparent;
  color: #0b1752;

  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

/* Remember Me / Forgot Password */
.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin: 10px 0 14px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 9px;

  color: #17213c;
  font-size: 14px;
  cursor: pointer;
}

.remember-me input {
  width: 17px;
  height: 17px;
  accent-color: #0b1752;
}

.forgot-button {
  padding: 0;
  border: none;
  background: transparent;

  color: #1646c7;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

/* Main Button */
.submit-button {
  width: 100%;
  height: 54px;
  margin-top: 8px;

  border: none;
  border-radius: 10px;
  background: #0b1752;
  color: #ffffff;

  font: inherit;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
}

.submit-button:hover {
  background: #172776;
}

/* Google Login */
.auth-divider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 14px 0 5px;
}

.auth-divider::before,
.auth-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #dce3ef;
}

.auth-divider span {
  color: #8490a5;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.8px;
  white-space: nowrap;
}

.google-button {
  width: 100%;
  min-height: 54px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  border: 1px solid #d5def0;
  border-radius: 10px;
  background: #ffffff;
  color: #17213c;

  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.google-button:hover {
  background: #f5f8ff;
  border-color: #aab9d9;
}

.google-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

/* Footer */
.form-footer {
  margin: 30px 0 0;
  color: #17213c;
  text-align: center;
  font-size: 14px;
}

.form-footer a {
  margin-left: 5px;
  color: #1646c7;
  font-weight: 700;
  text-decoration: none;
}

.form-footer a:hover {
  text-decoration: underline;
}

/* Feedback */
.feedback {
  padding: 12px;
  border-radius: 8px;
  font-size: 13px;
}

.feedback.error {
  color: #b42318;
  background: #fff1f0;
}

.feedback.info {
  color: #0b1752;
  background: #edf3ff;
}

/* Right Photo Panel */
.photo-panel {
  position: relative;
  min-height: 710px;
  overflow: hidden;
  background: #244b7c;
}

.hero-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: 72% center;
}

/* Dark overlay for readable text */
.photo-panel::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;

  background: linear-gradient(
    90deg,
    rgba(11, 23, 82, 0.8) 0%,
    rgba(11, 23, 82, 0.4) 55%,
    rgba(11, 23, 82, 0.15) 100%
  );

  pointer-events: none;
}

.photo-content {
  position: absolute;
  z-index: 2;

  top: 11%;
  left: 9%;
  right: 9%;

  color: #ffffff;
}

.photo-content h2 {
  margin: 0 0 22px;
  color: #ffffff;

  font-size: clamp(34px, 3.5vw, 54px);
  line-height: 1.14;
  letter-spacing: -1px;
}

.photo-content p {
  max-width: 400px;
  margin: 0;

  color: #ffffff;
  font-size: 17px;
  line-height: 1.65;
}

.accent-line {
  width: 90px;
  height: 6px;
  margin-top: 30px;

  border-radius: 20px;
  background: #8eb6ff;
}

/* Accessibility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Tablet */
@media (max-width: 1000px) {
  .form-panel {
    padding: 40px 30px;
  }

  .photo-content h2 {
    font-size: 38px;
  }

  .photo-content p {
    font-size: 15px;
  }
}

/* Mobile */
@media (max-width: 750px) {
  .auth-page {
    padding: 20px 14px;
  }

  .auth-container {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .form-panel {
    padding: 42px 24px;
  }

  .photo-panel {
    display: none;
  }

  .form-heading h1 {
    font-size: 28px;
  }

  .brand {
    font-size: 26px;
  }
}
</style>
