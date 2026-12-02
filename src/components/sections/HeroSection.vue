<script setup>
import { useId } from 'vue'
import vesselLogo from '../../assets/logo-vessel.webp'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const titleId = useId()

defineProps({
  eyebrow: {
    type: String,
    default: 'VESSEL ESPORT ARENA'
  },
  title: {
    type: String,
    default: 'Enter the Arena.'
  },
  description: {
    type: String,
    default:
      'Explore Vessel Esport Arena and find information about its facilities and services.'
  },
  visualSrc: {
    type: String,
    default: vesselLogo
  },
  visualAlt: {
    type: String,
    default: 'Vessel Esport Arena Viking mascot logo'
  }
})
</script>

<template>
  <section class="hero-section" :aria-labelledby="titleId">
    <PageContainer as="div" size="wide">
      <div class="hero-section__layout">
        <div class="hero-section__content">
          <p class="hero-section__eyebrow">{{ eyebrow }}</p>
          <h1 :id="titleId" class="hero-section__title">{{ title }}</h1>
          <p class="hero-section__description">{{ description }}</p>

          <div class="hero-section__actions">
            <BaseButton href="/facilities">Explore Facilities</BaseButton>
            <BaseButton href="/contact" variant="secondary">Contact Us</BaseButton>
          </div>
        </div>

        <div class="hero-section__visual">
          <img
            v-if="visualSrc"
            class="hero-section__image"
            :src="visualSrc"
            :alt="visualAlt"
            fetchpriority="high"
          />
          <div
            v-else
            class="hero-section__visual-placeholder"
            role="img"
            aria-label="Vessel Esport Arena logo or mascot asset has not been provided"
          >
            <span class="hero-section__placeholder-label">Brand visual</span>
            <span class="hero-section__placeholder-title">Logo / mascot</span>
            <span class="hero-section__placeholder-note">Approved asset needed</span>
          </div>
          <span class="hero-section__visual-corner" aria-hidden="true"></span>
        </div>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  display: flex;
  min-height: min(40rem, calc(100svh - 4.5rem));
  align-items: center;
  overflow: hidden;
  padding-block: clamp(3.5rem, 6.5vw, 5.5rem);
  background:
    radial-gradient(ellipse at 75% 48%, rgb(22 73 184 / 19%), transparent 35rem),
    linear-gradient(112deg, var(--color-navy) 0%, var(--color-obsidian) 66%);
}

.hero-section::before {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 9%) 50%, transparent 50.1%);
  content: '';
  pointer-events: none;
}

.hero-section__layout {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(20rem, 0.9fr);
  align-items: center;
  gap: clamp(2.5rem, 5vw, 5rem);
}

.hero-section__content {
  max-width: 42rem;
}

.hero-section__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  color: var(--color-gold);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero-section__eyebrow::before {
  width: 2rem;
  height: 2px;
  background: currentColor;
  content: '';
}

.hero-section__title {
  max-width: 10ch;
  color: var(--color-white);
  font-size: clamp(3rem, 6vw, 5.5rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 0.98;
  text-transform: uppercase;
  text-wrap: balance;
}

.hero-section__description {
  max-width: 34rem;
  margin-top: 1.5rem;
  color: var(--color-white);
  font-size: clamp(1rem, 1.5vw, 1.125rem);
  line-height: 1.7;
}

.hero-section__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.875rem;
  margin-top: 2rem;
}

.hero-section__visual {
  position: relative;
  display: grid;
  min-height: 24rem;
  place-items: center;
  padding: clamp(1rem, 3vw, 2.5rem);
  border: 1px solid var(--color-blue-border);
  background:
    linear-gradient(145deg, rgb(7 22 56 / 82%), rgb(8 10 16 / 88%)),
    var(--color-navy);
  box-shadow: var(--shadow-blue);
}

.hero-section__visual::before,
.hero-section__visual::after {
  position: absolute;
  width: 2.5rem;
  height: 2.5rem;
  border-color: var(--color-gold);
  border-style: solid;
  content: '';
  pointer-events: none;
}

.hero-section__visual::before {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.hero-section__visual::after {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.hero-section__image {
  width: min(100%, 28rem);
  max-height: 28rem;
  object-fit: contain;
}

.hero-section__visual-placeholder {
  display: grid;
  width: min(100%, 24rem);
  min-height: 21rem;
  align-content: center;
  justify-items: center;
  gap: 0.75rem;
  padding: 2rem;
  border: 1px dashed var(--color-blue);
  background:
    radial-gradient(ellipse at center, rgb(22 73 184 / 14%), transparent 68%),
    repeating-linear-gradient(135deg, transparent 0 1.25rem, rgb(22 73 184 / 7%) 1.25rem 1.3rem);
  text-align: center;
}

.hero-section__placeholder-label {
  color: var(--color-gold);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero-section__placeholder-title {
  color: var(--color-white);
  font-family: var(--font-heading);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  line-height: 1.1;
  text-transform: uppercase;
}

.hero-section__placeholder-note {
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

.hero-section__visual-corner {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  width: 1rem;
  height: 1rem;
  border-right: 1px solid var(--color-blue);
  border-bottom: 1px solid var(--color-blue);
}

@media (max-width: 52rem) {
  .hero-section {
    min-height: 0;
    padding-block: 3.5rem;
  }

  .hero-section__layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.25rem;
  }

  .hero-section__content {
    max-width: 38rem;
  }

  .hero-section__title {
    max-width: 9ch;
    font-size: clamp(3rem, 11vw, 4.5rem);
  }

  .hero-section__visual {
    min-height: clamp(16rem, 62vw, 23rem);
  }

  .hero-section__visual-placeholder {
    min-height: clamp(14rem, 56vw, 20rem);
  }
}

@media (max-width: 32rem) {
  .hero-section {
    padding-block: 3rem;
  }

  .hero-section__title {
    font-size: clamp(2.5rem, 12vw, 3.5rem);
  }

  .hero-section__actions {
    align-items: stretch;
    flex-direction: column;
  }

  .hero-section__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>
