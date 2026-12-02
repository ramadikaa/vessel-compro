<script setup>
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
  homeHref: {
    type: String,
    default: '/'
  }
})
</script>

<template>
  <footer class="site-footer">
    <div
      class="container site-footer__inner"
      :class="{ 'site-footer__inner--with-contact': $slots.contact }"
    >
      <div class="site-footer__brand-column">
        <RouterLink class="site-footer__brand" :to="homeHref">
          <img class="site-footer__brand-logo" :src="logoSrc" alt="" />
          <span>{{ brandName }}</span>
        </RouterLink>
        <slot name="description"></slot>
      </div>

      <nav class="site-footer__navigation" aria-label="Footer navigation">
        <ul>
          <li v-for="item in mainNavigation" :key="item.href">
            <RouterLink :to="item.href">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </nav>

      <div v-if="$slots.contact" class="site-footer__contact">
        <slot name="contact"></slot>
      </div>
    </div>

    <div class="container site-footer__bottom">
      <slot name="bottom">
        <span>{{ brandName }}</span>
      </slot>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-blue-border);
  background:
    linear-gradient(180deg, rgb(7 22 56 / 52%), transparent 72%),
    var(--color-obsidian);
}

.site-footer__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(12rem, 1fr);
  gap: 2rem;
  padding-block: 2.5rem;
}

.site-footer__inner--with-contact {
  grid-template-columns: minmax(0, 1.2fr) minmax(12rem, 1fr) minmax(12rem, 1fr);
}

.site-footer__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--color-white);
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  text-transform: uppercase;
}

.site-footer__brand-logo {
  width: 3rem;
  height: 3rem;
  flex: 0 0 auto;
  object-fit: contain;
}

.site-footer__navigation ul {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-footer__navigation a {
  color: var(--color-text-muted);
  font-size: 0.9rem;
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-ui);
}

@media (hover: hover) and (pointer: fine) {
  .site-footer__navigation a:hover {
    color: var(--color-gold);
  }
}

.site-footer__contact {
  color: var(--color-text-muted);
}

.site-footer__bottom {
  display: flex;
  min-height: 3.75rem;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgb(104 116 138 / 30%);
  color: var(--color-text-muted);
  font-size: 0.8rem;
}

@media (max-width: 48rem) {
  .site-footer__inner {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
    padding-block: 2.25rem;
  }

  .site-footer__brand-column {
    grid-column: 1 / -1;
  }
}

@media (max-width: 32rem) {
  .site-footer__inner {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .site-footer__brand-column {
    grid-column: auto;
  }

  .site-footer__brand-logo {
    width: 2.5rem;
    height: 2.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-footer__navigation a {
    transition: none;
  }
}
</style>
