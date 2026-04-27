<template>
  <div class="fslider">
    <div class="fslider-track" :style="{ transform: `translateX(-${current * 100}%)` }">
      <div
        v-for="proj in projects"
        :key="proj.id"
        class="fslide"
        :style="{ background: proj.thumbnail }"
      >
        <div class="fslide-bg-text">{{ proj.title.toUpperCase() }}</div>
        <div class="fslide-overlay">
          <div class="fslide-meta">
            <span class="fslide-year">{{ proj.year }}</span>
            <span class="fslide-cat">{{ proj.category }}</span>
          </div>
          <div class="fslide-tags">
            <span v-for="tag in proj.tags.slice(0,4)" :key="tag" class="fstag">{{ tag }}</span>
          </div>
          <h2 class="fslide-title">{{ proj.title }}</h2>
          <p class="fslide-subtitle">{{ proj.subtitle }}</p>
          <p class="fslide-desc">{{ proj.description }}</p>
          <div class="fslide-actions">
            <button class="fbtn fbtn-primary" @click="$emit('open', proj)">Lihat Detail →</button>
            <a v-if="proj.liveUrl" :href="proj.liveUrl" target="_blank" class="fbtn fbtn-ghost">Live Demo ↗</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <div class="fslider-nav">
      <button class="fnav-btn" @click="prev">‹</button>
      <div class="fnav-dots">
        <button
          v-for="(_, i) in projects"
          :key="i"
          class="fdot"
          :class="{ active: i === current }"
          @click="current = i"
        ></button>
      </div>
      <button class="fnav-btn" @click="next">›</button>
    </div>

    <!-- Progress bar -->
    <div class="fprogress">
      <div class="fprogress-bar" :style="{ width: `${((current+1)/projects.length)*100}%` }"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { Project } from '@/types'

const props = defineProps<{ projects: Project[] }>()
defineEmits(['open'])

const current = ref(0)
let timer: number

function next() { current.value = (current.value + 1) % props.projects.length }
function prev() { current.value = (current.value - 1 + props.projects.length) % props.projects.length }

onMounted(() => { timer = setInterval(next, 6000) })
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.fslider {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.07);
  background: #0a0a14;
}
.fslider-track {
  display: flex;
  transition: transform .7s cubic-bezier(.77,0,.18,1);
}
.fslide {
  min-width: 100%;
  height: 480px;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
}
.fslide-bg-text {
  position: absolute;
  right: -1rem;
  bottom: -2rem;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(8rem, 18vw, 14rem);
  opacity: .06;
  letter-spacing: -.05em;
  line-height: 1;
  color: #fff;
  user-select: none;
  white-space: nowrap;
}
.fslide-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, rgba(10,10,20,.95) 0%, rgba(10,10,20,.7) 60%, transparent 100%);
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 600px;
}
.fslide-meta { display: flex; gap: .75rem; margin-bottom: 1.25rem; }
.fslide-year {
  font-family: 'Space Mono', monospace;
  font-size: .72rem;
  color: #7a7a9a;
}
.fslide-cat {
  font-family: 'Space Mono', monospace;
  font-size: .72rem;
  color: #e8ff3b;
  background: rgba(232,255,59,.1);
  padding: .2rem .65rem;
  border-radius: 4px;
}
.fslide-tags { display: flex; gap: .4rem; flex-wrap: wrap; margin-bottom: 1.25rem; }
.fstag {
  font-family: 'Space Mono', monospace;
  font-size: .65rem;
  letter-spacing: .08em;
  padding: .3rem .75rem;
  border-radius: 5px;
  background: rgba(124,58,255,.18);
  border: 1px solid rgba(124,58,255,.28);
  color: #c4b5fd;
}
.fslide-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(3rem, 6vw, 5rem);
  line-height: .92;
  color: #f0f0f5;
  margin-bottom: .5rem;
}
.fslide-subtitle {
  font-family: 'Space Mono', monospace;
  font-size: .78rem;
  color: #e8ff3b;
  letter-spacing: .12em;
  text-transform: uppercase;
  margin-bottom: 1rem;
}
.fslide-desc { font-size: .92rem; color: rgba(255,255,255,.55); line-height: 1.65; margin-bottom: 2rem; max-width: 420px; }
.fslide-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
.fbtn {
  padding: .75rem 1.75rem;
  border-radius: 8px;
  font-family: 'Space Mono', monospace;
  font-size: .78rem;
  letter-spacing: .1em;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  transition: all .25s;
  border: none;
}
.fbtn-primary { background: #7c3aff; color: #fff; }
.fbtn-primary:hover { background: #6d2ef0; transform: translateY(-2px); }
.fbtn-ghost { background: rgba(255,255,255,.07); color: #f0f0f5; border: 1px solid rgba(255,255,255,.12); }
.fbtn-ghost:hover { background: rgba(255,255,255,.12); transform: translateY(-2px); }

.fslider-nav {
  position: absolute;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.fnav-btn {
  width: 38px; height: 38px;
  border-radius: 50%;
  background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.12);
  color: #f0f0f5;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background .2s;
}
.fnav-btn:hover { background: rgba(124,58,255,.3); border-color: rgba(124,58,255,.4); }
.fnav-dots { display: flex; gap: .5rem; }
.fdot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: rgba(255,255,255,.2);
  border: none;
  cursor: pointer;
  transition: all .3s;
  padding: 0;
}
.fdot.active { background: #e8ff3b; width: 22px; border-radius: 4px; }

.fprogress {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 2px;
  background: rgba(255,255,255,.06);
}
.fprogress-bar {
  height: 100%;
  background: linear-gradient(90deg, #7c3aff, #e8ff3b);
  transition: width .4s;
}
</style>
