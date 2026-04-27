<script setup lang="ts">
import type { Profile } from '@/types'

defineProps<{ profile: Profile }>()
defineEmits<{ scrollTo: [s: string] }>()
</script>

<template>
  <section id="hero" class="hero">
    <div class="hero__content">
      <div class="hero__tag">✦ Creative Developer & 3D Artist</div>
      <h1 class="hero__title">
        {{ profile.name.split(' ')[0] }}<br>
        <span>{{ profile.name.split(' ')[1] }}</span>
      </h1>
      <p class="hero__sub">{{ profile.tagline }}</p>
      <div class="hero__cta">
        <button class="btn btn--primary" @click="$emit('scrollTo','work')">Lihat Karya</button>
        <button class="btn btn--outline" @click="$emit('scrollTo','contact')">Hubungi Saya</button>
      </div>
    </div>
    <div class="hero__scroll">
      <div class="hero__scroll-line"></div>
      <span>Scroll untuk eksplorasi</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh; position: relative; z-index: 10;
  display: flex; flex-direction: column; justify-content: center;
  padding: 10rem 4rem 6rem;
  overflow: hidden;
}
.hero__tag {
  font-family: 'Space Mono', monospace;
  font-size: .75rem; letter-spacing: .3em; text-transform: uppercase;
  color: #e8ff3b; margin-bottom: 1.5rem;
  animation: fadeUp .8s .3s both;
}
.hero__title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(5rem, 13vw, 12rem);
  line-height: .88; letter-spacing: -.01em;
  margin-bottom: 2rem;
  animation: fadeUp .8s .5s both;
}
.hero__title span { color: #e8ff3b; }
.hero__sub {
  max-width: 500px; font-size: 1.05rem; color: #7a7a9a;
  line-height: 1.75; margin-bottom: 3rem;
  animation: fadeUp .8s .7s both;
}
.hero__cta { display: flex; gap: 1.2rem; animation: fadeUp .8s .9s both; flex-wrap: wrap; }
.btn {
  padding: .85rem 2.4rem;
  font-family: 'Space Mono', monospace; font-size: .78rem;
  letter-spacing: .15em; text-transform: uppercase;
  border-radius: 2px; cursor: pointer; transition: all .3s;
  text-decoration: none; border: 2px solid transparent;
}
.btn--primary { background: #e8ff3b; color: #0a0a0f; border-color: #e8ff3b; }
.btn--primary:hover { background: transparent; color: #e8ff3b; }
.btn--outline { background: transparent; color: #f0f0f5; border-color: rgba(255,255,255,.2); }
.btn--outline:hover { border-color: #e8ff3b; color: #e8ff3b; }
.hero__scroll {
  position: absolute; bottom: 3rem; left: 4rem;
  display: flex; align-items: center; gap: 1rem;
  animation: fadeUp .8s 1.2s both;
}
.hero__scroll span {
  font-family: 'Space Mono', monospace; font-size: .7rem;
  letter-spacing: .2em; color: #7a7a9a; text-transform: uppercase;
}
.hero__scroll-line {
  width: 60px; height: 1px;
  background: linear-gradient(90deg, #e8ff3b, transparent);
  animation: extend 2s 1.5s ease infinite alternate;
}
@keyframes extend { from { width: 40px } to { width: 80px } }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (max-width: 768px) {
  .hero { padding: 8rem 1.5rem 5rem; }
  .hero__scroll { left: 1.5rem; }
}
</style>
