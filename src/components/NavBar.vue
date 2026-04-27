<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{ currentSection: string }>()
const emit = defineEmits<{ navigate: [section: string] }>()

const scrolled = ref(false)
const mobileOpen = ref(false)

const links = ['hero','about','work','contact']
const labels: Record<string,string> = { hero:'Home', about:'Tentang', work:'Karya', contact:'Kontak' }

function onScroll() { scrolled.value = window.scrollY > 60 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

function nav(s: string) {
  emit('navigate', s)
  mobileOpen.value = false
  document.getElementById(s)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <nav :class="['nav', scrolled && 'nav--scrolled']">
    <div class="nav__logo" @click="nav('hero')">PORTO<span>.</span></div>
    <ul class="nav__links">
      <li v-for="l in links" :key="l">
        <button :class="['nav__btn', currentSection===l && 'nav__btn--active']" @click="nav(l)">
          {{ labels[l] }}
        </button>
      </li>
    </ul>
    <button class="nav__burger" @click="mobileOpen=!mobileOpen">
      <span /><span /><span />
    </button>
    <div v-if="mobileOpen" class="nav__mobile">
      <button v-for="l in links" :key="l" @click="nav(l)">{{ labels[l] }}</button>
    </div>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 200;
  display: flex; align-items: center;
  padding: 1.5rem 4rem;
  transition: background .4s, border-color .4s;
  border-bottom: 1px solid transparent;
}
.nav--scrolled {
  background: rgba(10,10,15,.95);
  border-color: rgba(255,255,255,.06);
  backdrop-filter: blur(16px);
}
.nav__logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.9rem; letter-spacing: .1em;
  color: #f0f0f5; cursor: pointer; margin-right: auto;
  transition: color .3s;
}
.nav__logo span { color: #e8ff3b; }
.nav__logo:hover { color: #e8ff3b; }
.nav__links { display: flex; gap: 2.5rem; list-style: none; }
.nav__btn {
  background: none; border: none; cursor: pointer;
  font-family: 'Space Mono', monospace;
  font-size: .75rem; letter-spacing: .18em;
  text-transform: uppercase; color: #7a7a9a;
  transition: color .3s; padding: .3rem 0;
  position: relative;
}
.nav__btn::after {
  content: ''; position: absolute; bottom: -2px; left: 0; right: 0;
  height: 1px; background: #e8ff3b;
  transform: scaleX(0); transition: transform .3s;
}
.nav__btn:hover, .nav__btn--active { color: #e8ff3b; }
.nav__btn--active::after, .nav__btn:hover::after { transform: scaleX(1); }
.nav__burger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: .5rem;
}
.nav__burger span { display: block; width: 22px; height: 1.5px; background: #f0f0f5; }
.nav__mobile {
  position: absolute; top: 100%; left: 0; right: 0;
  background: rgba(10,10,15,.98); border-bottom: 1px solid rgba(255,255,255,.06);
  display: flex; flex-direction: column; padding: 1rem 2rem;
}
.nav__mobile button {
  background: none; border: none; cursor: pointer;
  font-family: 'Space Mono', monospace;
  font-size: .85rem; letter-spacing: .15em; text-transform: uppercase;
  color: #7a7a9a; padding: .9rem 0; text-align: left;
  border-bottom: 1px solid rgba(255,255,255,.04);
  transition: color .3s;
}
.nav__mobile button:hover { color: #e8ff3b; }
@media (max-width: 768px) {
  .nav { padding: 1.2rem 1.5rem; }
  .nav__links { display: none; }
  .nav__burger { display: flex; }
}
</style>
