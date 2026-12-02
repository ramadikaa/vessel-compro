<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import vesselLogo from '../../assets/logo-vessel.webp'
import { mainNavigation } from '../../data/navigation.js'

defineProps({
  brandName: {
    type: String,
    default: 'Vessel Esport Arena'
  },
  logoSrc: {
    type: String,
    default: vesselLogo
  },
  activeHref: {
    type: String,
    default: ''
  },
  contactHref: {
    type: String,
    default: '/contact'
  }
})

const headerElement = ref(null)
const isMenuOpen = ref(false)
const isAutoHideEnabled = ref(false)
const isHeaderVisible = ref(true)

let hideTimer
let pointerMediaQuery

function clearHideTimer() {
  if (hideTimer !== undefined) {
    window.clearTimeout(hideTimer)
    hideTimer = undefined
  }
}

function showHeader() {
  if (!isAutoHideEnabled.value) return

  clearHideTimer()
  isHeaderVisible.value = true
}

function scheduleHeaderHide() {
  if (!isAutoHideEnabled.value) return

  if (window.scrollY <= 0) {
    clearHideTimer()
    isHeaderVisible.value = true
    return
  }

  if (
    !isHeaderVisible.value ||
    isMenuOpen.value ||
    hideTimer !== undefined
  ) {
    return
  }

  hideTimer = window.setTimeout(() => {
    hideTimer = undefined

    if (window.scrollY <= 0) {
      isHeaderVisible.value = true
      return
    }

    if (
      isMenuOpen.value ||
      headerElement.value?.contains(document.activeElement) ||
      headerElement.value?.matches(':hover')
    ) {
      return
    }

    isHeaderVisible.value = false
  }, 1000)
}

function handleScroll() {
  if (!isAutoHideEnabled.value) return

  if (window.scrollY <= 0) {
    showHeader()
    return
  }

  if (!headerElement.value?.matches(':hover')) {
    scheduleHeaderHide()
  }
}

function handleDocumentPointerMove(event) {
  if (!isAutoHideEnabled.value || event.pointerType === 'touch') return

  if (event.clientY <= 32) {
    showHeader()
    return
  }

  if (headerElement.value?.contains(event.target)) {
    clearHideTimer()
    return
  }

  scheduleHeaderHide()
}

function updatePointerSupport() {
  isAutoHideEnabled.value = pointerMediaQuery.matches

  if (!isAutoHideEnabled.value) {
    clearHideTimer()
    isHeaderVisible.value = true
    return
  }

  if (headerElement.value?.matches(':hover')) {
    showHeader()
  } else {
    isHeaderVisible.value = true
    scheduleHeaderHide()
  }
}

function closeMenu() {
  isMenuOpen.value = false
}

onMounted(() => {
  pointerMediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
  pointerMediaQuery.addEventListener('change', updatePointerSupport)
  document.addEventListener('pointermove', handleDocumentPointerMove, { passive: true })
  window.addEventListener('scroll', handleScroll, { passive: true })
  updatePointerSupport()
})

onUnmounted(() => {
  clearHideTimer()
  pointerMediaQuery?.removeEventListener('change', updatePointerSupport)
  document.removeEventListener('pointermove', handleDocumentPointerMove)
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div
    v-if="isAutoHideEnabled"
    class="site-header__reveal-zone"
    aria-hidden="true"
    @pointerenter="showHeader"
  ></div>

  <header
    ref="headerElement"
    class="site-header"
    :class="{
      'site-header--auto-hide': isAutoHideEnabled,
      'site-header--hidden': isAutoHideEnabled && !isHeaderVisible
    }"
    @keydown.esc="closeMenu"
    @pointerenter="showHeader"
    @pointerleave="scheduleHeaderHide"
    @focusin="showHeader"
    @focusout="scheduleHeaderHide"
  >
    <div class="container site-header__inner">
      <RouterLink class="site-header__brand" to="/" aria-label="Vessel Esport Arena home" @click="closeMenu">
        <img class="site-header__brand-logo" :src="logoSrc" alt="" />
        <span>{{ brandName }}</span>
      </RouterLink>

      <button
        class="site-header__menu-toggle"
        type="button"
        aria-controls="site-primary-navigation"
        :aria-expanded="isMenuOpen"
        :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="site-header__menu-icon" :class="{ 'is-open': isMenuOpen }" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      <nav
        id="site-primary-navigation"
        class="site-nav"
        :class="{ 'is-open': isMenuOpen }"
        aria-label="Primary navigation"
      >
        <ul class="site-nav__list">
          <li v-for="item in mainNavigation" :key="item.href">
            <RouterLink
              class="site-nav__link"
              :class="{ 'site-nav__link--contact': item.href === contactHref }"
              :to="item.href"
              :aria-current="activeHref === item.href ? 'page' : undefined"
              @click="closeMenu"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--color-blue-border);
  background: var(--color-obsidian);
}

.site-header__reveal-zone {
  position: fixed;
  z-index: 9;
  inset: 0 0 auto;
  height: 2rem;
}

.site-header--auto-hide {
  transition: transform var(--duration-fast) var(--ease-ui);
}

.site-header--hidden {
  transform: translateY(calc(-100% - 1px));
}

.site-header__inner {
  display: flex;
  min-height: 4.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.site-header__brand {
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: 0.65rem;
  color: var(--color-white);
  font-family: var(--font-heading);
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.2;
  text-decoration: none;
  text-transform: uppercase;
}

.site-header__brand-logo {
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  object-fit: contain;
}

.site-nav__list {
  display: flex;
  align-items: center;
  gap: clamp(0.5rem, 1.4vw, 1.4rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav__link {
  position: relative;
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  color: var(--color-white);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-ui);
}

.site-nav__link[aria-current='page'] {
  color: var(--color-gold);
}

.site-nav__link:not(.site-nav__link--contact)[aria-current='page']::after {
  position: absolute;
  right: 0;
  bottom: 0.25rem;
  left: 0;
  height: 2px;
  background: var(--color-gold);
  content: '';
}

.site-nav__link--contact {
  min-height: 2.5rem;
  padding-inline: 0.85rem;
  border: 1px solid var(--color-blue);
  background: var(--color-navy);
}

.site-nav__link--contact[aria-current='page'] {
  border-color: var(--color-gold);
  box-shadow: var(--shadow-blue);
}

@media (hover: hover) and (pointer: fine) {
  .site-nav__link:hover {
    color: var(--color-gold);
  }

  .site-nav__link--contact:hover {
    border-color: var(--color-gold);
    box-shadow: var(--shadow-blue);
  }
}

.site-header__menu-toggle {
  display: none;
  width: 2.75rem;
  height: 2.75rem;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-blue-border);
  background: var(--color-navy);
  color: var(--color-white);
  cursor: pointer;
}

.site-header__menu-icon {
  display: grid;
  width: 1.25rem;
  gap: 0.25rem;
}

.site-header__menu-icon span {
  width: 100%;
  height: 2px;
  background: currentColor;
  transition: transform var(--duration-fast) var(--ease-ui), opacity var(--duration-fast) ease;
}

.site-header__menu-icon.is-open span:first-child {
  transform: translateY(6px) rotate(45deg);
}

.site-header__menu-icon.is-open span:nth-child(2) {
  opacity: 0;
}

.site-header__menu-icon.is-open span:last-child {
  transform: translateY(-6px) rotate(-45deg);
}

@media (max-width: 52rem) {
  .site-header__inner {
    min-height: 4.5rem;
    flex-wrap: wrap;
    gap: 0;
    padding-block: 0.75rem;
  }

  .site-header__brand {
    font-size: 0.9rem;
  }

  .site-header__brand-logo {
    width: 2.5rem;
    height: 2.5rem;
  }

  .site-header__menu-toggle {
    display: inline-flex;
  }

  .site-nav {
    display: none;
    width: 100%;
    padding-top: 0.75rem;
  }

  .site-nav.is-open {
    display: block;
  }

  .site-nav__list {
    align-items: stretch;
    flex-direction: column;
    gap: 0.25rem;
    padding-block: 0.5rem 0.25rem;
    border-top: 1px solid var(--color-blue-border);
  }

  .site-nav__link {
    width: 100%;
    padding-inline: 0.75rem;
  }

  .site-nav__link--contact {
    justify-content: center;
    margin-top: 0.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-header--auto-hide {
    transition: none;
  }

  .site-nav__link,
  .site-header__menu-icon span {
    transition: none;
  }
}
</style>
