<script setup>
import { onMounted, ref } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { useScrollAnimations } from '@/composables/useScrollAnimations'

import Preloader from '@/components/effects/Preloader.vue'
import CustomCursor from '@/components/effects/CustomCursor.vue'
import AtmosphereBackground from '@/components/effects/AtmosphereBackground.vue'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import Hero from '@/components/sections/Hero.vue'
import About from '@/components/sections/About.vue'
import Skills from '@/components/sections/Skills.vue'
import Projects from '@/components/sections/Projects.vue'
import Experience from '@/components/sections/Experience.vue'
import Education from '@/components/sections/Education.vue'
import Contact from '@/components/sections/Contact.vue'

const isPreloaderActive = ref(true)

const { initTheme } = useTheme()
const { lenis, scrollProgress, showScrollTop, startScroll, scrollToTop } = useSmoothScroll({
  locked: isPreloaderActive,
})
const { playHeroEntrance } = useScrollAnimations()

const onPreloaderComplete = () => {
  isPreloaderActive.value = false
  startScroll()
  playHeroEntrance()
}

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div class="relative min-h-screen bg-canvas font-sans text-chalk selection:bg-signal selection:text-white">
    <!-- Subtle Technical Custom Cursor (Pointer-fine devices only) -->
    <CustomCursor />

    <!-- Cinematic Page Preloader -->
    <Preloader @complete="onPreloaderComplete" />

    <!-- Living Atmospheric Particle Canvas Background -->
    <AtmosphereBackground />

    <!-- Top Reading Progress Line (Fluid & Reactive) -->
    <div
      class="fixed top-0 left-0 z-[60] h-[2px] bg-signal transition-all duration-75 ease-out"
      :style="{ width: `${scrollProgress}%` }"
    ></div>

    <!-- Header Navigation with Sound Toggle -->
    <Navbar :lenis="lenis" />

    <!-- Main Sections -->
    <main class="relative z-10 w-full overflow-hidden">
      <Hero :lenis="lenis" />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </main>

    <!-- Footer -->
    <Footer :lenis="lenis" />

    <!-- Floating Back to Top Button with Magnetic Feel -->
    <button
      type="button"
      data-magnetic
      aria-label="Scroll back to top"
      class="fixed bottom-6 right-6 z-40 border border-hairline-strong bg-surface-elevated px-3.5 py-2 font-mono text-xs uppercase tracking-widest text-chalk shadow-2xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-signal hover:bg-signal hover:text-white focus-visible:ring-2 focus-visible:ring-signal focus:outline-none"
      :class="showScrollTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'"
      @click="scrollToTop"
    >
      <span>TOP ↑</span>
    </button>
  </div>
</template>
