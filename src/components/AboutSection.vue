<script setup lang="ts">
import { ref } from 'vue'
import type { Profile } from '@/types'

const props = defineProps<{ profile: Profile }>()

const avatarUrl = ref<string | null>(props.profile.avatar)
const fileInput = ref<HTMLInputElement>()

function triggerUpload() { fileInput.value?.click() }

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file && file.type.startsWith('image/')) {
    avatarUrl.value = URL.createObjectURL(file)
  }
}
</script>

<template>
  <section id="about" class="about">
    <div class="about__inner">
      <div class="about__left reveal">
        <div class="section-label">// Tentang Saya</div>
        <h2 class="section-title">PIKIRAN<br>DI BALIK<br>LAYAR</h2>
        <p class="about__text">{{ profile.bio }}</p>
        <p class="about__text">{{ profile.bioExtra }}</p>
        <div class="about__skills">
          <div v-for="skill in profile.skills" :key="skill" class="skill-item">
            <span class="skill-dot"></span>{{ skill }}
          </div>
        </div>
      </div>

      <div class="about__right">
        <!-- Profile Photo -->
        <div class="about__avatar-wrap reveal">
          <div class="about__avatar" @click="triggerUpload">
            <img v-if="avatarUrl" :src="avatarUrl" alt="Profile" />
            <div v-else class="about__avatar-placeholder">
              <div class="avatar-icon">👤</div>
              <span>Klik untuk upload foto</span>
            </div>
            <div class="about__avatar-overlay">
              <span>Ganti Foto</span>
            </div>
          </div>
          <input ref="fileInput" type="file" accept="image/*" @change="onFileChange" style="display:none" />
          <div class="about__name-tag">{{ profile.name }}</div>
          <div class="about__title-tag">{{ profile.title }}</div>
        </div>

        <!-- Stats -->
        <div class="about__stats reveal">
          <div v-for="stat in profile.stats" :key="stat.label"
            class="stat-card" :style="{ '--accent': stat.accent }">
            <div class="stat-num" :style="{ color: stat.accent }">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative; z-index: 10;
  background: rgba(17,17,24,.88);
  backdrop-filter: blur(20px);
  padding: 8rem 4rem;
}
.about__inner {
  max-width: 1200px; margin: 0 auto;
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 6rem; align-items: start;
}
.section-label {
  font-family: 'Space Mono', monospace;
  font-size: .7rem; letter-spacing: .3em;
  color: #e8ff3b; text-transform: uppercase; margin-bottom: 1.5rem;
}
.section-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(3rem, 5vw, 5rem);
  line-height: .92; margin-bottom: 2rem;
}
.about__text { font-size: .95rem; color: #7a7a9a; line-height: 1.8; margin-bottom: 1.2rem; }
.about__skills {
  display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; margin-top: 2rem;
}
.skill-item {
  display: flex; align-items: center; gap: .7rem;
  font-family: 'Space Mono', monospace; font-size: .75rem; color: #7a7a9a;
}
.skill-dot { width: 6px; height: 6px; background: #3bffd8; border-radius: 50%; flex-shrink: 0; }

/* Avatar */
.about__avatar-wrap { display: flex; flex-direction: column; align-items: center; margin-bottom: 2rem; }
.about__avatar {
  width: 200px; height: 200px; border-radius: 50%;
  border: 2px solid rgba(232,255,59,.3);
  cursor: pointer; position: relative; overflow: hidden;
  transition: border-color .3s;
  background: rgba(255,255,255,.03);
}
.about__avatar:hover { border-color: #e8ff3b; }
.about__avatar img { width: 100%; height: 100%; object-fit: cover; }
.about__avatar-placeholder {
  width: 100%; height: 100%;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .5rem;
}
.avatar-icon { font-size: 3rem; opacity: .3; }
.about__avatar-placeholder span {
  font-family: 'Space Mono', monospace; font-size: .65rem;
  letter-spacing: .1em; color: #7a7a9a; text-align: center; padding: 0 1rem;
}
.about__avatar-overlay {
  position: absolute; inset: 0;
  background: rgba(10,10,15,.8);
  display: flex; align-items: center; justify-content: center;
  opacity: 0; transition: opacity .3s;
  font-family: 'Space Mono', monospace; font-size: .75rem;
  letter-spacing: .1em; color: #e8ff3b;
}
.about__avatar:hover .about__avatar-overlay { opacity: 1; }
.about__name-tag {
  font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem;
  margin-top: 1rem; letter-spacing: .05em;
}
.about__title-tag {
  font-family: 'Space Mono', monospace; font-size: .7rem;
  color: #7a7a9a; letter-spacing: .1em; margin-top: .3rem;
}

.about__stats {
  display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
}
.stat-card {
  background: rgba(255,255,255,.025);
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 4px; padding: 1.5rem;
  transition: border-color .3s, transform .3s;
}
.stat-card:hover { transform: translateY(-4px); border-color: var(--accent, rgba(232,255,59,.4)); }
.stat-num { font-family: 'Bebas Neue', sans-serif; font-size: 3.2rem; line-height: 1; }
.stat-label { font-size: .78rem; color: #7a7a9a; margin-top: .5rem; }

.reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s, transform .8s; }
.reveal.visible { opacity: 1; transform: none; }

@media (max-width: 900px) {
  .about__inner { grid-template-columns: 1fr; gap: 3rem; }
  .about { padding: 6rem 1.5rem; }
}
</style>
