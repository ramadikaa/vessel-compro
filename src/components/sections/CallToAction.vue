<script setup>
import { useId } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const headingId = useId()

defineProps({
  eyebrow: {
    type: String,
    default: 'YOUR NEXT MOVE'
  },
  title: {
    type: String,
    default: 'Ready to explore Vessel?'
  },
  description: {
    type: String,
    default: 'Explore verified facility details or find the official contact information.'
  },
  facilitiesHref: {
    type: String,
    default: '/facilities'
  },
  contactHref: {
    type: String,
    default: '/contact'
  }
})
</script>

<template>
  <section class="call-to-action" :aria-labelledby="headingId">
    <PageContainer as="div" size="wide">
      <div class="call-to-action__panel">
        <div class="call-to-action__content">
          <p class="call-to-action__eyebrow">{{ eyebrow }}</p>
          <h2 :id="headingId" class="call-to-action__title">{{ title }}</h2>
          <p class="call-to-action__description">{{ description }}</p>
        </div>

        <div class="call-to-action__actions">
          <BaseButton :href="facilitiesHref">Explore Facilities</BaseButton>
          <BaseButton :href="contactHref" variant="secondary">Contact Us</BaseButton>
        </div>
        <span class="call-to-action__accent" aria-hidden="true"></span>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.call-to-action {
  position: relative;
  overflow: hidden;
  padding-block: clamp(2.75rem, 5.5vw, 4.5rem);
  background: var(--color-obsidian);
}

.call-to-action__panel {
  position: relative;
  display: flex;
  min-height: 15rem;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  overflow: hidden;
  padding: clamp(1.75rem, 4vw, 3.5rem);
  border: 1px solid var(--color-blue-border);
  background:
    radial-gradient(ellipse at 86% 50%, rgb(22 73 184 / 25%), transparent 32rem),
    linear-gradient(110deg, var(--color-navy), var(--color-obsidian));
  box-shadow: var(--shadow-blue);
}

.call-to-action__content {
  position: relative;
  z-index: 1;
  max-width: 46rem;
}

.call-to-action__eyebrow {
  margin-bottom: 0.875rem;
  color: var(--color-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.call-to-action__title {
  max-width: 18ch;
  color: var(--color-white);
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.call-to-action__description {
  max-width: 38rem;
  margin-top: 1rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.call-to-action__actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  min-width: 11rem;
}

.call-to-action__accent {
  position: absolute;
  right: -3rem;
  bottom: -7rem;
  width: 18rem;
  height: 18rem;
  border: 1px solid rgb(22 73 184 / 46%);
  transform: rotate(45deg);
  pointer-events: none;
}

.call-to-action__accent::before,
.call-to-action__accent::after {
  position: absolute;
  inset: 1.25rem;
  border: 1px solid rgb(22 73 184 / 32%);
  content: '';
}

.call-to-action__accent::after {
  inset: 2.5rem;
  border-color: rgb(242 197 34 / 30%);
}

@media (max-width: 52rem) {
  .call-to-action__panel {
    min-height: 0;
    align-items: flex-start;
    flex-direction: column;
    gap: 2rem;
  }

  .call-to-action__actions {
    width: min(100%, 22rem);
  }
}

@media (max-width: 36rem) {
  .call-to-action {
    padding-block: 3rem;
  }

  .call-to-action__panel {
    gap: 1.5rem;
    padding: 1.5rem;
  }

  .call-to-action__actions {
    width: 100%;
  }
}
</style>
