<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Project } from '@/types'

const props = defineProps<{ project: Project | null }>()
defineEmits<{ close: [] }>()

const activeMedia = ref(0)

// Reset active index when project changes
watch(() => props.project, () => { activeMedia.value = 0 })

const allMedia = computed(() => props.project?.media ?? [])

const tagColors = ['#e8ff3b', '#ff3b6b', '#3bffd8', '#a855f7', '#fb923c']
function tagColor(i: number) { return tagColors[i % tagColors.length] }

// Prevent body scroll when modal open
watch(() => props.project, (p) => {
  document.body.style.overflow = p ? 'hidden' : ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="detail">
      <div v-if="project" class="detail-overlay" @click.self="$emit('close')">
        <div class="detail" role="dialog" :aria-label="project.title">

          <!-- Breadcrumb -->
          <div class="detail__breadcrumb">
            <button class="detail__back" @click="$emit('close')">← Kembali</button>
            <span class="detail__bc-sep">Proyek</span>
            <span class="detail__bc-arrow">›</span>
            <span class="detail__bc-current">{{ project.title }}</span>
            <button class="detail__close" @click="$emit('close')">✕</button>
          </div>

          <div class="detail__body">
            <!-- ── LEFT ─────────────────────────────────── -->
            <div class="detail__left">
              <h1 class="detail__title">{{ project.title }}</h1>
              <div class="detail__underline"
                :style="{ background: `linear-gradient(90deg, ${project.color}, #7c3aed)` }">
              </div>

              <p class="detail__desc">{{ project.longDescription }}</p>

              <!-- Stats -->
              <div class="detail__stats">
                <div class="detail__stat">
                  <span class="detail__stat-icon">&lt;/&gt;</span>
                  <div>
                    <div class="detail__stat-num">{{ project.totalTech }}</div>
                    <div class="detail__stat-label">Total Teknologi</div>
                  </div>
                </div>
                <div class="detail__stat">
                  <span class="detail__stat-icon">⬡</span>
                  <div>
                    <div class="detail__stat-num">{{ project.mainFeatures }}</div>
                    <div class="detail__stat-label">Fitur Utama</div>
                  </div>
                </div>
              </div>

              <!-- Action buttons -->
              <div class="detail__actions">
                <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank"
                  class="detail__btn detail__btn--primary">↗ Live Demo</a>
                <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank"
                  class="detail__btn detail__btn--outline">⌥ Github</a>
              </div>

              <!-- Tech stack -->
              <div class="detail__section">
                <div class="detail__section-title">&lt;/&gt; Technologies Used</div>
                <div class="detail__tags">
                  <span v-for="(t, i) in project.techStack" :key="t" class="detail__tag"
                    :style="{ color: tagColor(i), borderColor: tagColor(i)+'44', background: tagColor(i)+'11' }">
                    ○ {{ t }}
                  </span>
                </div>
              </div>
            </div>

            <!-- ── RIGHT ────────────────────────────────── -->
            <div class="detail__right">
              <!-- Media viewer — no upload, just show existing media or placeholder -->
              <div class="detail__media-box">
                <template v-if="allMedia.length > 0 && allMedia[activeMedia]?.src">
                  <video
                    v-if="allMedia[activeMedia].type === 'video'"
                    :src="allMedia[activeMedia].src"
                    controls class="detail__media-item"
                  />
                  <img
                    v-else
                    :src="allMedia[activeMedia].src"
                    :alt="allMedia[activeMedia].alt"
                    class="detail__media-item"
                  />
                </template>
                <div v-else class="detail__media-placeholder">
                  <span class="detail__placeholder-letter">{{ project.title.charAt(0) }}</span>
                </div>

                <!-- Thumbnails only if multiple media -->
                <div v-if="allMedia.length > 1" class="detail__thumbs">
                  <button
                    v-for="(m, i) in allMedia" :key="i"
                    :class="['detail__thumb', i === activeMedia && 'detail__thumb--active']"
                    @click="activeMedia = i"
                  >
                    <img v-if="m.type === 'image' && m.src" :src="m.src" :alt="m.alt" />
                    <span v-else class="detail__thumb-video">▶</span>
                  </button>
                </div>
              </div>

              <!-- Key Features -->
              <div class="detail__features">
                <div class="detail__section-title">★ Key Features</div>
                <ul class="detail__feature-list">
                  <li v-for="f in project.keyFeatures" :key="f">
                    <span class="detail__feature-dot"
                      :style="{ background: project.color }">
                    </span>
                    {{ f }}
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

<style scoped>
.detail-overlay {
  position: fixed; inset: 0; z-index: 500;
  background: rgba(5,5,10,.92); backdrop-filter: blur(14px);
  overflow-y: auto; display: flex;
  align-items: flex-start; justify-content: center;
  padding: 2rem 1rem 4rem;
}
.detail {
  background: #0f0f18;
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 10px; width: 100%; max-width: 1080px;
  padding: 2rem 2rem 2.5rem; position: relative;
  margin-top: 1rem;
}

/* Breadcrumb */
.detail__breadcrumb {
  display: flex; align-items: center; gap: .75rem;
  margin-bottom: 2.5rem; flex-wrap: wrap;
}
.detail__back {
  background: rgba(255,255,255,.07);
  border: 1px solid rgba(255,255,255,.12);
  color: #f0f0f5; padding: .45rem 1.1rem;
  border-radius: 20px; font-size: .8rem;
  cursor: pointer; transition: all .3s;
}
.detail__back:hover { border-color: #e8ff3b; color: #e8ff3b; }
.detail__bc-sep { font-size: .82rem; color: #7a7a9a; }
.detail__bc-arrow { color: rgba(255,255,255,.25); font-size: .85rem; }
.detail__bc-current { font-size: .85rem; color: #f0f0f5; }
.detail__close {
  margin-left: auto;
  background: rgba(255,255,255,.06);
  border: 1px solid rgba(255,255,255,.1);
  color: #f0f0f5; border-radius: 50%;
  width: 36px; height: 36px;
  cursor: pointer; font-size: .9rem; transition: all .3s;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.detail__close:hover { background: rgba(232,255,59,.15); color: #e8ff3b; border-color: #e8ff3b; }

/* Body grid */
.detail__body {
  display: grid; grid-template-columns: 1fr 1.15fr; gap: 3rem;
}

/* Left */
.detail__title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.2rem, 5vw, 3.8rem);
  line-height: .95; margin-bottom: .8rem; letter-spacing: .01em;
}
.detail__underline {
  height: 3px; width: 80px; border-radius: 2px; margin-bottom: 1.6rem;
}
.detail__desc {
  font-size: .9rem; color: #7a7a9a; line-height: 1.8; margin-bottom: 2rem;
}
.detail__stats { display: flex; gap: 1rem; margin-bottom: 2rem; }
.detail__stat {
  flex: 1; background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 8px; padding: 1rem 1.2rem;
  display: flex; align-items: center; gap: .9rem;
}
.detail__stat-icon {
  font-family: 'Space Mono', monospace; font-size: .95rem; color: #7a7a9a; flex-shrink: 0;
}
.detail__stat-num {
  font-family: 'Bebas Neue', sans-serif; font-size: 2.2rem; line-height: 1; color: #e8ff3b;
}
.detail__stat-label { font-size: .72rem; color: #7a7a9a; margin-top: .2rem; }

.detail__actions { display: flex; gap: .85rem; margin-bottom: 2rem; flex-wrap: wrap; }
.detail__btn {
  padding: .72rem 1.5rem; border-radius: 6px;
  font-family: 'Space Mono', monospace; font-size: .76rem;
  letter-spacing: .1em; text-transform: uppercase;
  text-decoration: none; cursor: pointer;
  transition: all .3s; border: 1px solid; display: inline-flex;
  align-items: center; gap: .5rem;
}
.detail__btn--primary {
  background: rgba(232,255,59,.1); border-color: rgba(232,255,59,.35); color: #e8ff3b;
}
.detail__btn--primary:hover { background: rgba(232,255,59,.2); }
.detail__btn--outline {
  background: rgba(124,58,237,.1); border-color: rgba(124,58,237,.35); color: #a855f7;
}
.detail__btn--outline:hover { background: rgba(124,58,237,.2); }

.detail__section { margin-top: 1.5rem; }
.detail__section-title {
  font-size: .84rem; font-weight: 600; color: #f0f0f5;
  margin-bottom: .9rem; display: flex; align-items: center; gap: .5rem;
}
.detail__tags { display: flex; gap: .45rem; flex-wrap: wrap; }
.detail__tag {
  font-family: 'Space Mono', monospace; font-size: .68rem; letter-spacing: .08em;
  padding: .32rem .85rem; border-radius: 20px; border: 1px solid;
}

/* Right – media */
.detail__media-box { margin-bottom: 1.5rem; }
.detail__media-item {
  width: 100%; height: 280px; object-fit: cover;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,.08); display: block;
}
.detail__media-placeholder {
  width: 100%; height: 280px; border-radius: 8px;
  border: 1px solid rgba(255,255,255,.08);
  background: rgba(255,255,255,.025);
  display: flex; align-items: center; justify-content: center;
}
.detail__placeholder-letter {
  font-family: 'Bebas Neue', sans-serif; font-size: 7rem; opacity: .08;
}
.detail__thumbs {
  display: flex; gap: .5rem; margin-top: .75rem; flex-wrap: wrap;
}
.detail__thumb {
  width: 62px; height: 50px; border-radius: 5px; overflow: hidden;
  border: 1px solid rgba(255,255,255,.1); cursor: pointer;
  background: rgba(255,255,255,.04);
  display: flex; align-items: center; justify-content: center;
  transition: border-color .25s; padding: 0;
}
.detail__thumb--active { border-color: #e8ff3b; }
.detail__thumb img { width: 100%; height: 100%; object-fit: cover; }
.detail__thumb-video { font-size: 1rem; color: #7a7a9a; }

/* Features */
.detail__features {
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 8px; padding: 1.5rem;
}
.detail__feature-list {
  list-style: none; display: flex; flex-direction: column;
  gap: 1rem; margin-top: .6rem;
}
.detail__feature-list li {
  display: flex; align-items: center; gap: .85rem;
  font-size: .88rem; color: #a0a0c0; line-height: 1.4;
}
.detail__feature-dot {
  width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
}

/* Transition */
.detail-enter-active { transition: opacity .28s ease, transform .28s ease; }
.detail-leave-active { transition: opacity .22s ease; }
.detail-enter-from { opacity: 0; transform: scale(.98) translateY(10px); }
.detail-leave-to { opacity: 0; }

@media (max-width: 820px) {
  .detail__body { grid-template-columns: 1fr; }
  .detail { padding: 1.5rem 1rem 2rem; }
  .detail-overlay { padding: 1rem .5rem 3rem; }
}
</style>
