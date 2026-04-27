<script setup lang="ts">
import { ref, computed, nextTick, watch } from 'vue'
import type { Project } from '@/types'
import ProjectCard from './ProjectCard.vue'

const props = defineProps<{ projects: Project[] }>()
const emit = defineEmits<{ openProject: [id: string] }>()

const view = ref<'featured' | 'all'>('featured')

const featured = computed(() => props.projects.filter(p => p.featured))
const all = computed(() => props.projects)
const displayed = computed(() => view.value === 'featured' ? featured.value : all.value)

// FIX: Re-run scroll reveal whenever view changes so new cards animate in
function observeNewCards() {
  nextTick(() => {
    const cards = document.querySelectorAll('.work__grid .reveal:not(.visible)')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          // stagger each card
          const idx = Array.from(document.querySelectorAll('.work__grid .reveal')).indexOf(e.target as HTMLElement)
          setTimeout(() => {
            e.target.classList.add('visible')
          }, idx * 80)
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.05 })
    cards.forEach(el => obs.observe(el))
    // Also immediately show cards already in view
    cards.forEach(el => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight) {
        const idx = Array.from(document.querySelectorAll('.work__grid .reveal')).indexOf(el as HTMLElement)
        setTimeout(() => el.classList.add('visible'), idx * 80)
      }
    })
  })
}

watch(view, () => {
  // Reset visibility on old cards then observe new ones
  nextTick(() => {
    document.querySelectorAll('.work__grid .reveal').forEach(el => el.classList.remove('visible'))
    observeNewCards()
  })
})
</script>

<template>
  <section id="work" class="work">
    <div class="work__inner">
      <div class="work__header reveal">
        <div>
          <div class="section-label">// Portofolio</div>
          <h2 class="section-title">{{ view === 'featured' ? 'KARYA TERPILIH' : 'SEMUA PROYEK' }}</h2>
        </div>
        <div class="work__toggle">
          <button
            :class="['toggle-btn', view === 'featured' && 'toggle-btn--active']"
            @click="view = 'featured'"
          >★ Karya Terpilih</button>
          <button
            :class="['toggle-btn', view === 'all' && 'toggle-btn--active']"
            @click="view = 'all'"
          >⊞ Semua Proyek</button>
        </div>
      </div>

      <Transition name="fade" mode="out-in" @after-enter="observeNewCards">
        <div :key="view" class="work__grid">
          <ProjectCard
            v-for="(proj, i) in displayed"
            :key="proj.id"
            :project="proj"
            :featured="view === 'featured' && i === 0"
            class="reveal"
            @open="emit('openProject', $event)"
          />
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.work {
  position: relative; z-index: 10;
  background: rgba(10,10,15,.92); backdrop-filter: blur(20px);
  padding: 8rem 4rem;
}
.work__inner { max-width: 1200px; margin: 0 auto; }
.work__header {
  display: flex; justify-content: space-between; align-items: flex-end;
  margin-bottom: 3rem; flex-wrap: wrap; gap: 2rem;
}
.section-label {
  font-family: 'Space Mono', monospace; font-size: .7rem;
  letter-spacing: .3em; color: #e8ff3b; text-transform: uppercase; margin-bottom: 1.2rem;
}
.section-title {
  font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: .92;
}
.work__toggle { display: flex; gap: .5rem; }
.toggle-btn {
  padding: .65rem 1.4rem; border-radius: 4px; cursor: pointer;
  font-family: 'Space Mono', monospace; font-size: .72rem;
  letter-spacing: .1em; text-transform: uppercase;
  border: 1px solid rgba(255,255,255,.1);
  background: transparent; color: #7a7a9a; transition: all .3s;
}
.toggle-btn--active, .toggle-btn:hover {
  border-color: #e8ff3b; color: #e8ff3b; background: rgba(232,255,59,.07);
}
.work__grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem;
}
/* FIX: reveal starts hidden, .visible shows it */
.reveal { opacity: 0; transform: translateY(36px); transition: opacity .7s ease, transform .7s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

.fade-enter-active { transition: opacity .25s ease, transform .25s ease; }
.fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from { opacity: 0; transform: translateY(10px); }
.fade-leave-to { opacity: 0; }

@media (max-width: 768px) {
  .work { padding: 6rem 1.5rem; }
  .work__grid { grid-template-columns: 1fr; }
  .work__header { flex-direction: column; align-items: flex-start; }
}
</style>
