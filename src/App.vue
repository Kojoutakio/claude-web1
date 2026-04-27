<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import NavBar from '@/components/NavBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import WorkSection from '@/components/WorkSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import ProjectDetail from '@/components/ProjectDetail.vue'
import { useThreeScene } from '@/composables/useThreeScene'
import { profile, projects } from '@/data/portfolio'
import type { Project } from '@/types'

// Three.js background — called after mount via nextTick so canvas exists
useThreeScene('bg-canvas')

const currentSection = ref('hero')
const selectedProject = ref<Project | null>(null)

function openProject(id: string) {
  selectedProject.value = projects.find(p => p.id === id) ?? null
}

// ── Custom cursor ──────────────────────────────────────────
const cursorX = ref(0), cursorY = ref(0)
const trailX = ref(0), trailY = ref(0)
let trailRaf = 0

function onMouse(e: MouseEvent) {
  cursorX.value = e.clientX
  cursorY.value = e.clientY
}
function trailLoop() {
  trailX.value += (cursorX.value - trailX.value) * .1
  trailY.value += (cursorY.value - trailY.value) * .1
  trailRaf = requestAnimationFrame(trailLoop)
}

// ── Scroll reveal (global, re-usable) ─────────────────────
let revealObs: IntersectionObserver

function setupReveal() {
  revealObs?.disconnect()
  revealObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60)
        revealObs.unobserve(e.target)
      }
    })
  }, { threshold: 0.08 })
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObs.observe(el))
}

// ── Active section tracker ─────────────────────────────────
let sectionObs: IntersectionObserver
const sectionIds = ['hero', 'about', 'work', 'contact']

onMounted(() => {
  window.addEventListener('mousemove', onMouse)
  trailLoop()

  nextTick(() => {
    setupReveal()

    sectionObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) currentSection.value = e.target.id })
    }, { threshold: .35 })
    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) sectionObs.observe(el)
    })
  })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouse)
  cancelAnimationFrame(trailRaf)
  revealObs?.disconnect()
  sectionObs?.disconnect()
})

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="app">
    <!-- Custom cursor -->
    <div class="cursor" :style="{ left: cursorX + 'px', top: cursorY + 'px' }"></div>
    <div class="cursor-trail" :style="{ left: Math.round(trailX) + 'px', top: Math.round(trailY) + 'px' }"></div>

    <!-- Three.js 3D background canvas -->
    <canvas id="bg-canvas" class="bg-canvas"></canvas>

    <!-- Navigation -->
    <NavBar :current-section="currentSection" @navigate="scrollTo" />

    <!-- Main content -->
    <main>
      <HeroSection :profile="profile" @scroll-to="scrollTo" />
      <AboutSection :profile="profile" />
      <WorkSection :projects="projects" @open-project="openProject" />
      <ContactSection />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <p>© 2024 {{ profile.name }}</p>
      <p>Vue 3 + TypeScript + Three.js</p>
    </footer>

    <!-- Project detail modal -->
    <ProjectDetail :project="selectedProject" @close="selectedProject = null" />
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=Space+Mono:wght@400;700&display=swap');

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  background: #0a0a0f;
  color: #f0f0f5;
  font-family: 'DM Sans', sans-serif;
  overflow-x: hidden;
  cursor: none;
}

.app { position: relative; min-height: 100vh; }

/* 3D canvas fixed behind everything */
.bg-canvas {
  position: fixed; top: 0; left: 0;
  width: 100%; height: 100%;
  z-index: 0;
  pointer-events: none;
  display: block;
}

/* All content above canvas */
main, nav, .footer { position: relative; z-index: 10; }

/* Custom cursor */
.cursor {
  position: fixed; width: 10px; height: 10px;
  background: #e8ff3b; border-radius: 50%;
  pointer-events: none; z-index: 9999;
  transform: translate(-50%, -50%);
  mix-blend-mode: difference;
  transition: width .12s, height .12s;
}
.cursor-trail {
  position: fixed; width: 30px; height: 30px;
  border: 1px solid rgba(232,255,59,.35); border-radius: 50%;
  pointer-events: none; z-index: 9998;
  transform: translate(-50%, -50%);
}

/* Footer */
.footer {
  background: rgba(10,10,15,.98);
  border-top: 1px solid rgba(255,255,255,.05);
  padding: 1.8rem 4rem;
  display: flex; justify-content: space-between; align-items: center;
}
.footer p { font-family: 'Space Mono', monospace; font-size: .7rem; color: #4a4a6a; }

/* Global reveal animation */
.reveal { opacity: 0; transform: translateY(32px); transition: opacity .75s ease, transform .75s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

@media (max-width: 768px) {
  .footer { padding: 1.5rem; flex-direction: column; gap: .5rem; text-align: center; }
  body { cursor: auto; }
  .cursor, .cursor-trail { display: none; }
}
</style>
