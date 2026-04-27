<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Project } from '../types'

const props = defineProps<{ projects: Project[] }>()
const emit = defineEmits<{ openProject: [project: Project] }>()

const featured = computed(() => props.projects.filter((p) => p.featured))
const current = ref(0)

function prev() {
  current.value = (current.value - 1 + featured.value.length) % featured.value.length
}
function next() {
  current.value = (current.value + 1) % featured.value.length
}

function tagClass(color: string) {
  return `tag tag-${color}`
}

const colorMap: Record<string, string> = {
  'yellow': 'rgba(232,255,59,.08)',
  'red': 'rgba(255,59,107,.08)',
  'teal': 'rgba(59,255,216,.08)',
  'purple': 'rgba(168,85,247,.08)',
  'blue': 'rgba(59,130,246,.08)'
}

function cardBg(project: Project) {
  const c = project.tags[0]?.color || 'yellow'
  return `background: linear-gradient(135deg, var(--bg-2), ${colorMap[c] || 'transparent'})`
}
</script>

<template>
  <section id="work">
    <div class="work-wrap">
      <div class="work-header reveal">
        <div>
          <div class="section-label">// Karya Terpilih</div>
          <h2 class="section-title">FEATURED<br><span class="text-accent-y">WORK</span></h2>
        </div>
        <div class="work-controls">
          <button class="ctrl-btn" @click="prev" aria-label="Previous">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <span class="ctrl-counter">{{ current + 1 }} / {{ featured.length }}</span>
          <button class="ctrl-btn" @click="next" aria-label="Next">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>

      <!-- Slide -->
      <TransitionGroup name="slide" tag="div" class="featured-slider">
        <div
          v-for="(project, idx) in featured"
          v-show="idx === current"
          :key="project.id"
          class="featured-card reveal"
          :style="cardBg(project)"
        >
          <div class="fc-left">
            <!-- Media -->
            <div class="fc-media">
              <img :src="project.media[0].url" :alt="project.title" class="fc-img" />
              <div class="fc-year">{{ project.year }}</div>
            </div>

            <!-- Thumbnails if multiple -->
            <div v-if="project.media.length > 1" class="fc-thumbrow">
              <div v-for="(m, i) in project.media.slice(0, 3)" :key="i" class="fc-mini-thumb">
                <img :src="m.thumbnail || m.url" :alt="m.caption" />
                <div v-if="m.type === 'video'" class="mini-play">▶</div>
              </div>
            </div>
          </div>

          <div class="fc-right">
            <div class="fc-cat">{{ project.category }}</div>
            <h3 class="fc-title">{{ project.title }}</h3>
            <p class="fc-subtitle">{{ project.subtitle }}</p>
            <p class="fc-desc">{{ project.description }}</p>

            <div class="fc-tags">
              <span v-for="tag in project.tags" :key="tag.label" :class="tagClass(tag.color)">
                {{ tag.label }}
              </span>
            </div>

            <div class="fc-feats">
              <div v-for="f in project.keyFeatures.slice(0, 3)" :key="f" class="fc-feat-item">
                <span class="feat-check">✓</span> {{ f }}
              </div>
            </div>

            <div class="fc-actions">
              <button class="btn btn-primary" @click="$emit('openProject', project)">
                Lihat Detail
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </button>
              <a v-if="project.githubUrl" :href="project.githubUrl" class="btn btn-ghost" target="_blank">Github</a>
            </div>
          </div>
        </div>
      </TransitionGroup>

      <!-- Dots -->
      <div class="slide-dots reveal">
        <button
          v-for="(_, i) in featured"
          :key="i"
          :class="['dot', { active: i === current }]"
          @click="current = i"
          :aria-label="`Slide ${i + 1}`"
        ></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  position: relative;
  z-index: 10;
  padding: 6rem 4rem;
  background: rgba(12,12,22,.92);
  backdrop-filter: blur(24px);
}
.work-wrap { max-width: 1300px; margin: 0 auto; }
.work-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2.5rem;
}
.work-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.ctrl-btn {
  width: 42px; height: 42px;
  border-radius: 50%;
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--text);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: none;
  transition: var(--transition);
}
.ctrl-btn:hover { border-color: var(--accent-y); color: var(--accent-y); }
.ctrl-counter {
  font-family: var(--font-mono);
  font-size: .78rem;
  color: var(--text-muted);
  min-width: 44px;
  text-align: center;
}

.featured-slider { position: relative; min-height: 420px; }
.featured-card {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 2.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 2.5rem;
  align-items: start;
  transition: border-color .4s;
}
.featured-card:hover { border-color: var(--border-hover); }

.fc-media {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-3);
}
.fc-img {
  width: 100%;
  display: block;
  aspect-ratio: 16/10;
  object-fit: cover;
}
.fc-year {
  position: absolute;
  top: .9rem; right: .9rem;
  background: rgba(0,0,0,.7);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: .2rem .7rem;
  font-family: var(--font-mono);
  font-size: .68rem;
  color: var(--accent-y);
}
.fc-thumbrow {
  display: flex;
  gap: .5rem;
  margin-top: .75rem;
}
.fc-mini-thumb {
  flex: 1;
  position: relative;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--border);
  cursor: none;
}
.fc-mini-thumb img {
  width: 100%;
  aspect-ratio: 16/10;
  object-fit: cover;
  display: block;
}
.mini-play {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,.5);
  color: var(--accent-y);
  font-size: .9rem;
}

.fc-cat {
  font-family: var(--font-mono);
  font-size: .68rem;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: var(--accent-y);
  margin-bottom: .5rem;
}
.fc-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.8rem);
  line-height: .95;
  margin-bottom: .4rem;
}
.fc-subtitle {
  font-size: .85rem;
  color: var(--accent-t);
  font-family: var(--font-mono);
  margin-bottom: 1rem;
}
.fc-desc { font-size: .9rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 1.25rem; }
.fc-tags { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: 1.25rem; }
.fc-feats { margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: .55rem; }
.fc-feat-item { font-size: .83rem; color: var(--text-muted); display: flex; align-items: center; gap: .6rem; }
.feat-check { color: var(--accent-t); font-weight: 700; }
.fc-actions { display: flex; gap: 1rem; }

/* Slide transition */
.slide-enter-active, .slide-leave-active { transition: opacity .3s, transform .3s; }
.slide-enter-from { opacity: 0; transform: translateX(30px); }
.slide-leave-to { opacity: 0; transform: translateX(-30px); }

.slide-dots {
  display: flex;
  justify-content: center;
  gap: .6rem;
  margin-top: 2rem;
}
.dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--border);
  border: none;
  cursor: none;
  transition: var(--transition);
}
.dot.active { background: var(--accent-y); transform: scale(1.3); }

@media (max-width: 900px) {
  section { padding: 5rem 1.5rem; }
  .featured-card { grid-template-columns: 1fr; }
}
</style>
