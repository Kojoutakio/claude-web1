<script setup lang="ts">
import type { Project } from '@/types'

defineProps<{ project: Project; featured?: boolean }>()
defineEmits<{ open: [id: string] }>()

const tagColors = ['#e8ff3b','#ff3b6b','#3bffd8','#a855f7','#fb923c']
function tagColor(i: number) { return tagColors[i % tagColors.length] }
</script>

<template>
  <div :class="['pcard', featured && 'pcard--featured']" @click="$emit('open', project.id)">
    <div class="pcard__thumb" :style="{ background: `radial-gradient(ellipse at 60% 40%, ${project.color}18, #0a0a0f 70%)` }">
      <!-- Media slot -->
      <div class="pcard__media-bg">
        <span class="pcard__bg-text">{{ project.title.charAt(0) }}</span>
      </div>
      <div class="pcard__overlay">
        <div class="pcard__tags">
          <span v-for="(tag, i) in project.tags" :key="tag" class="pcard__tag"
            :style="{ color: tagColor(i), borderColor: tagColor(i)+'33', background: tagColor(i)+'0d' }">
            {{ tag }}
          </span>
        </div>
        <h3 class="pcard__name">{{ project.title }}</h3>
        <p class="pcard__desc">{{ project.description }}</p>
      </div>
    </div>
    <div class="pcard__footer">
      <span class="pcard__meta">{{ project.year }} · {{ project.category }}</span>
      <span class="pcard__cta">Detail Proyek →</span>
    </div>
  </div>
</template>

<style scoped>
.pcard {
  background: rgba(255,255,255,.02);
  border: 1px solid rgba(255,255,255,.06);
  border-radius: 4px; overflow: hidden;
  cursor: pointer; transition: transform .35s, border-color .35s;
}
.pcard:hover { transform: translateY(-7px); border-color: rgba(232,255,59,.3); }
.pcard--featured { grid-column: 1 / -1; }
.pcard__thumb {
  height: 260px; position: relative; overflow: hidden;
}
.pcard--featured .pcard__thumb { height: 340px; }
.pcard__media-bg {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
}
.pcard__bg-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 11rem; opacity: .05;
  transition: opacity .4s, transform .4s;
  user-select: none;
}
.pcard:hover .pcard__bg-text { opacity: .1; transform: scale(1.06); }
.pcard__overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(10,10,15,.96) 0%, transparent 55%);
  display: flex; flex-direction: column; justify-content: flex-end;
  padding: 1.8rem;
}
.pcard__tags { display: flex; gap: .4rem; flex-wrap: wrap; margin-bottom: .8rem; }
.pcard__tag {
  font-family: 'Space Mono', monospace; font-size: .62rem;
  letter-spacing: .1em; text-transform: uppercase;
  padding: .25rem .7rem; border-radius: 2px; border: 1px solid;
}
.pcard__name {
  font-family: 'Bebas Neue', sans-serif; font-size: 1.9rem; margin-bottom: .4rem;
}
.pcard__desc { font-size: .82rem; color: #7a7a9a; line-height: 1.55; }
.pcard__footer {
  padding: 1.2rem 1.8rem;
  display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid rgba(255,255,255,.04);
}
.pcard__meta { font-family: 'Space Mono', monospace; font-size: .72rem; color: #7a7a9a; }
.pcard__cta {
  font-family: 'Space Mono', monospace; font-size: .72rem;
  color: #e8ff3b; letter-spacing: .1em; text-transform: uppercase;
  transition: letter-spacing .3s;
}
.pcard:hover .pcard__cta { letter-spacing: .2em; }
</style>
