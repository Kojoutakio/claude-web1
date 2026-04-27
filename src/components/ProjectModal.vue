<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="project" class="modal-backdrop" @click.self="$emit('close')">
        <div class="modal-box">
          <!-- Header -->
          <div class="modal-header">
            <button class="btn-back" @click="$emit('close')">← Kembali</button>
            <div class="breadcrumb">Projects › {{ project.title }}</div>
          </div>

          <div class="modal-body">
            <!-- Left Column -->
            <div class="modal-left">
              <h1 class="modal-title">{{ project.title }}</h1>
              <div class="modal-accent-line"></div>
              <p class="modal-desc">{{ project.longDescription }}</p>

              <div class="modal-stats">
                <div v-for="s in project.stats" :key="s.label" class="mstat">
                  <div class="mstat-icon">⚡</div>
                  <div class="mstat-num">{{ s.value }}</div>
                  <div class="mstat-label">{{ s.label }}</div>
                </div>
              </div>

              <div class="modal-actions">
                <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" class="mbtn mbtn-primary">
                  <span>↗</span> Live Demo
                </a>
                <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" class="mbtn mbtn-outline">
                  <span>⌥</span> Github
                </a>
              </div>

              <!-- Technologies -->
              <div class="modal-section">
                <div class="modal-section-title"><span>‹/›</span> Technologies Used</div>
                <div class="tech-tags">
                  <span v-for="t in project.technologies" :key="t.name" class="tech-tag">
                    {{ t.icon }} {{ t.name }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Right Column -->
            <div class="modal-right">
              <!-- Media Slider -->
              <div class="media-slider">
                <div class="media-slide" :style="slideStyle(project)">
                  <div class="slide-overlay">
                    <div class="media-tags">
                      <span v-for="tag in project.tags" :key="tag" class="mtag">{{ tag }}</span>
                    </div>
                    <div v-if="project.mediaFiles[activeSlide]" class="slide-caption">
                      {{ project.mediaFiles[activeSlide].caption }}
                    </div>
                  </div>
                </div>

                <!-- File Upload Preview Area -->
                <div class="media-upload-note">
                  <div class="upload-row">
                    <div
                      v-for="(mf, idx) in project.mediaFiles"
                      :key="idx"
                      class="thumb-dot"
                      :class="{ active: activeSlide === idx }"
                      @click="activeSlide = idx"
                    >
                      <span v-if="mf.type === 'video'">▶</span>
                      <span v-else>◉</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Key Features -->
              <div class="features-box">
                <div class="features-title">☆ Key Features</div>
                <ul class="features-list">
                  <li v-for="f in project.features" :key="f" class="feature-item">
                    <span class="feature-dot"></span> {{ f }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Project } from '@/types'

defineProps<{ project: Project | null }>()
defineEmits(['close'])

const activeSlide = ref(0)

function slideStyle(p: Project) {
  return { background: p.thumbnailType === 'color' ? p.thumbnail : `url(${p.thumbnail}) center/cover` }
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed; inset: 0;
  background: rgba(0,0,0,.85);
  backdrop-filter: blur(12px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  overflow-y: auto;
}
.modal-box {
  background: #0e0e18;
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 16px;
  width: 100%;
  max-width: 1100px;
  overflow: hidden;
}
.modal-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.25rem 2rem;
  border-bottom: 1px solid rgba(255,255,255,.06);
  background: rgba(255,255,255,.02);
}
.btn-back {
  background: rgba(255,255,255,.07);
  border: 1px solid rgba(255,255,255,.1);
  color: #f0f0f5;
  padding: .5rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: .85rem;
  transition: background .2s;
  font-family: 'DM Sans', sans-serif;
}
.btn-back:hover { background: rgba(255,255,255,.12); }
.breadcrumb { font-family: 'Space Mono', monospace; font-size: .75rem; color: #7a7a9a; }

.modal-body {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 0;
}
.modal-left {
  padding: 2.5rem 2rem;
  border-right: 1px solid rgba(255,255,255,.06);
}
.modal-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  line-height: .95;
  color: #f0f0f5;
  margin-bottom: .75rem;
}
.modal-accent-line {
  width: 80px; height: 3px;
  background: linear-gradient(90deg, #7c3aff, #e8ff3b);
  border-radius: 2px;
  margin-bottom: 1.5rem;
}
.modal-desc { color: #7a7a9a; line-height: 1.75; font-size: .95rem; margin-bottom: 2rem; }

.modal-stats { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
.mstat {
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  flex: 1; min-width: 100px;
}
.mstat-icon { font-size: .7rem; margin-bottom: .25rem; }
.mstat-num { font-family: 'Bebas Neue', sans-serif; font-size: 2rem; color: #e8ff3b; line-height: 1; }
.mstat-label { font-size: .72rem; color: #7a7a9a; margin-top: .25rem; font-family: 'Space Mono', monospace; }

.modal-actions { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
.mbtn {
  padding: .75rem 1.75rem;
  border-radius: 8px;
  font-size: .82rem;
  font-family: 'Space Mono', monospace;
  letter-spacing: .1em;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: .5rem;
  transition: all .25s;
  cursor: pointer;
}
.mbtn-primary { background: #7c3aff; color: #fff; border: 1px solid #7c3aff; }
.mbtn-primary:hover { background: #6d2ef0; }
.mbtn-outline { background: rgba(124,58,255,.12); color: #f0f0f5; border: 1px solid rgba(124,58,255,.3); }
.mbtn-outline:hover { border-color: #7c3aff; }

.modal-section { margin-top: 1.5rem; }
.modal-section-title {
  font-family: 'Space Mono', monospace;
  font-size: .78rem;
  color: #7c3aff;
  letter-spacing: .1em;
  margin-bottom: .75rem;
  display: flex;
  align-items: center;
  gap: .5rem;
}
.tech-tags { display: flex; flex-wrap: wrap; gap: .5rem; }
.tech-tag {
  background: rgba(124,58,255,.12);
  border: 1px solid rgba(124,58,255,.25);
  color: #c4b5fd;
  padding: .35rem .9rem;
  border-radius: 6px;
  font-size: .78rem;
  font-family: 'Space Mono', monospace;
}

.modal-right { padding: 2.5rem 2rem; }
.media-slider { border-radius: 12px; overflow: hidden; margin-bottom: 1.5rem; }
.media-slide {
  height: 260px;
  border-radius: 12px;
  position: relative;
  overflow: hidden;
}
.slide-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(10,10,20,.9) 0%, transparent 60%);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}
.media-tags { display: flex; gap: .4rem; flex-wrap: wrap; margin-bottom: .5rem; }
.mtag {
  background: rgba(124,58,255,.2);
  border: 1px solid rgba(124,58,255,.3);
  color: #c4b5fd;
  padding: .25rem .65rem;
  border-radius: 4px;
  font-size: .68rem;
  font-family: 'Space Mono', monospace;
}
.slide-caption { color: rgba(255,255,255,.6); font-size: .8rem; }
.media-upload-note { margin-top: .75rem; }
.upload-row { display: flex; gap: .5rem; justify-content: center; }
.thumb-dot {
  width: 28px; height: 28px;
  background: rgba(255,255,255,.06);
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 6px;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: .7rem;
  color: #7a7a9a;
  transition: all .2s;
}
.thumb-dot.active { border-color: #7c3aff; background: rgba(124,58,255,.2); color: #c4b5fd; }

.features-box {
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 12px;
  padding: 1.5rem;
}
.features-title {
  font-family: 'Space Mono', monospace;
  font-size: .85rem;
  color: #e8ff3b;
  margin-bottom: 1rem;
  display: flex; align-items: center; gap: .5rem;
}
.features-list { list-style: none; display: flex; flex-direction: column; gap: .75rem; }
.feature-item { display: flex; align-items: center; gap: .75rem; font-size: .88rem; color: #d0d0e0; }
.feature-dot { width: 7px; height: 7px; background: #7c3aff; border-radius: 50%; flex-shrink: 0; }

/* Modal transition */
.modal-enter-active, .modal-leave-active { transition: opacity .3s, transform .3s; }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(.97); }
</style>
