<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { ContactForm } from '@/types'

const form = reactive<ContactForm>({ name: '', email: '', subject: '', message: '' })
const status = ref<'idle'|'sending'|'success'|'error'>('idle')
const errorMsg = ref('')

function validate() {
  if (!form.name.trim()) return 'Nama wajib diisi'
  if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return 'Email tidak valid'
  if (!form.subject.trim()) return 'Subjek wajib diisi'
  if (form.message.trim().length < 10) return 'Pesan minimal 10 karakter'
  return null
}

async function submit() {
  errorMsg.value = validate() ?? ''
  if (errorMsg.value) return
  status.value = 'sending'
  // Simulate API call — replace with your endpoint
  await new Promise(r => setTimeout(r, 1800))
  status.value = 'success'
  Object.assign(form, { name:'', email:'', subject:'', message:'' })
  setTimeout(() => { status.value = 'idle' }, 4000)
}
</script>

<template>
  <section id="contact" class="contact">
    <div class="contact__inner">
      <div class="contact__left reveal">
        <div class="section-label">// Ayo Berkolaborasi</div>
        <h2 class="section-title">PUNYA IDE<br><span>GILA?</span></h2>
        <p class="contact__sub">Saya selalu terbuka untuk proyek baru dan kolaborasi kreatif. Mari wujudkan visi Anda menjadi kenyataan.</p>
        <div class="contact__info">
          <div class="contact__info-item">
            <span class="contact__info-icon">✉</span>
            <span>halo@porto.dev</span>
          </div>
          <div class="contact__info-item">
            <span class="contact__info-icon">📍</span>
            <span>Jakarta, Indonesia</span>
          </div>
          <div class="contact__info-item">
            <span class="contact__info-icon">⏰</span>
            <span>Respons dalam 24 jam</span>
          </div>
        </div>
        <div class="contact__socials">
          <a href="https://github.com" target="_blank" class="social-btn">GH</a>
          <a href="https://linkedin.com" target="_blank" class="social-btn">LI</a>
          <a href="https://instagram.com" target="_blank" class="social-btn">IG</a>
        </div>
      </div>

      <div class="contact__right reveal">
        <form class="contact__form" @submit.prevent="submit" novalidate>
          <h3 class="form__title">Kirim Pesan</h3>

          <div class="form__row">
            <div class="form__field">
              <label class="form__label">Nama *</label>
              <input v-model="form.name" type="text" class="form__input" placeholder="Nama lengkap Anda" :disabled="status==='sending'" />
            </div>
            <div class="form__field">
              <label class="form__label">Email *</label>
              <input v-model="form.email" type="email" class="form__input" placeholder="email@anda.com" :disabled="status==='sending'" />
            </div>
          </div>

          <div class="form__field">
            <label class="form__label">Subjek *</label>
            <input v-model="form.subject" type="text" class="form__input" placeholder="Tentang apa?" :disabled="status==='sending'" />
          </div>

          <div class="form__field">
            <label class="form__label">Pesan *</label>
            <textarea v-model="form.message" class="form__textarea" placeholder="Ceritakan proyek Anda..." :disabled="status==='sending'"></textarea>
          </div>

          <p v-if="errorMsg" class="form__error">⚠ {{ errorMsg }}</p>

          <Transition name="fade">
            <div v-if="status==='success'" class="form__success">
              ✓ Pesan berhasil dikirim! Saya akan segera menghubungi Anda.
            </div>
          </Transition>

          <button type="submit" class="form__submit" :disabled="status==='sending'">
            <span v-if="status==='sending'" class="form__spinner">⟳</span>
            <span v-else>Kirim Pesan →</span>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative; z-index: 10;
  background: rgba(17,17,24,.9); backdrop-filter: blur(20px);
  padding: 8rem 4rem;
}
.contact__inner {
  max-width: 1200px; margin: 0 auto;
  display: grid; grid-template-columns: 1fr 1.3fr; gap: 5rem; align-items: start;
}
.section-label {
  font-family: 'Space Mono', monospace; font-size: .7rem;
  letter-spacing: .3em; color: #e8ff3b; text-transform: uppercase; margin-bottom: 1.2rem;
}
.section-title {
  font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem,5vw,5rem);
  line-height: .92; margin-bottom: 1.5rem;
}
.section-title span { color: #ff3b6b; }
.contact__sub { font-size: .95rem; color: #7a7a9a; line-height: 1.75; margin-bottom: 2.5rem; }
.contact__info { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
.contact__info-item {
  display: flex; align-items: center; gap: .9rem;
  font-size: .9rem; color: #a0a0c0;
}
.contact__info-icon { width: 32px; text-align: center; font-size: 1rem; }
.contact__socials { display: flex; gap: .75rem; }
.social-btn {
  width: 44px; height: 44px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,.12);
  display: flex; align-items: center; justify-content: center;
  font-family: 'Space Mono', monospace; font-size: .7rem; font-weight: 700;
  color: #7a7a9a; text-decoration: none;
  transition: all .3s;
}
.social-btn:hover { border-color: #e8ff3b; color: #e8ff3b; background: rgba(232,255,59,.07); }

/* Form */
.contact__form {
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 8px; padding: 2.5rem;
}
.form__title {
  font-family: 'Bebas Neue', sans-serif; font-size: 2rem;
  margin-bottom: 2rem; letter-spacing: .05em;
}
.form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form__field { display: flex; flex-direction: column; gap: .5rem; margin-bottom: 1.25rem; }
.form__label {
  font-family: 'Space Mono', monospace; font-size: .7rem;
  letter-spacing: .15em; color: #7a7a9a; text-transform: uppercase;
}
.form__input, .form__textarea {
  background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1);
  color: #f0f0f5; border-radius: 4px; padding: .75rem 1rem;
  font-family: 'DM Sans', sans-serif; font-size: .9rem;
  transition: border-color .3s; outline: none; width: 100%;
}
.form__input:focus, .form__textarea:focus { border-color: #e8ff3b; }
.form__input:disabled, .form__textarea:disabled { opacity: .5; cursor: not-allowed; }
.form__input::placeholder, .form__textarea::placeholder { color: #3a3a5a; }
.form__textarea { min-height: 130px; resize: vertical; }
.form__error {
  font-family: 'Space Mono', monospace; font-size: .75rem;
  color: #ff3b6b; margin-bottom: 1rem;
}
.form__success {
  background: rgba(59,255,216,.08); border: 1px solid rgba(59,255,216,.25);
  border-radius: 4px; padding: 1rem; font-size: .85rem; color: #3bffd8;
  margin-bottom: 1rem;
}
.form__submit {
  width: 100%; padding: 1rem; border-radius: 4px;
  background: #e8ff3b; border: none; cursor: pointer;
  font-family: 'Space Mono', monospace; font-size: .82rem;
  letter-spacing: .15em; text-transform: uppercase;
  color: #0a0a0f; font-weight: 700;
  transition: all .3s; display: flex; align-items: center; justify-content: center; gap: .5rem;
}
.form__submit:hover:not(:disabled) { background: #d4eb2e; transform: translateY(-2px); }
.form__submit:disabled { opacity: .6; cursor: not-allowed; }
.form__spinner { display: inline-block; animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.fade-enter-active, .fade-leave-active { transition: opacity .4s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s, transform .8s; }
.reveal.visible { opacity: 1; transform: none; }

@media (max-width: 900px) {
  .contact { padding: 6rem 1.5rem; }
  .contact__inner { grid-template-columns: 1fr; gap: 3rem; }
  .form__row { grid-template-columns: 1fr; }
}
</style>
