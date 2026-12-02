<script setup>
import { useId } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const headingId = useId()

defineProps({
  reasons: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: 'Why Choose Vessel?'
  },
  description: {
    type: String,
    default: 'Only verified business details will explain what sets Vessel Esport Arena apart.'
  },
  facilitiesHref: {
    type: String,
    default: '/facilities'
  }
})
</script>

<template>
  <section class="why-choose" :aria-labelledby="headingId">
    <PageContainer as="div" size="wide">
      <div class="why-choose__heading">
        <p class="why-choose__eyebrow">WHY VESSEL</p>
        <h2 :id="headingId" class="why-choose__title">{{ title }}</h2>
        <p class="why-choose__description">{{ description }}</p>
      </div>

      <ul v-if="reasons.length" class="why-choose__list">
        <li v-for="(reason, index) in reasons" :key="reason.id" class="why-choose__card">
          <span class="why-choose__number" aria-hidden="true">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <h3 class="why-choose__card-title">{{ reason.title }}</h3>
          <p v-if="reason.description" class="why-choose__card-description">
            {{ reason.description }}
          </p>
        </li>
      </ul>

      <div v-else class="why-choose__pending" role="status">
        <span class="why-choose__pending-mark" aria-hidden="true"></span>
        <p>Verified reasons to choose Vessel will be added after confirmation.</p>
      </div>

      <div class="why-choose__action">
        <BaseButton :href="facilitiesHref" variant="secondary">Explore Facilities</BaseButton>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.why-choose {
  position: relative;
  overflow: hidden;
  padding-block: var(--section-padding-block);
  background:
    radial-gradient(ellipse at 50% 0%, rgb(22 73 184 / 14%), transparent 36rem),
    var(--color-obsidian);
}

.why-choose::before {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%);
  content: '';
  pointer-events: none;
}

.why-choose > :deep(.container) {
  position: relative;
}

.why-choose__heading {
  max-width: 46rem;
  margin: 0 auto 2.5rem;
  text-align: center;
}

.why-choose__eyebrow {
  margin-bottom: 0.875rem;
  color: var(--color-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.why-choose__title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.why-choose__description {
  max-width: 38rem;
  margin: 1rem auto 0;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.why-choose__list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.why-choose__card {
  position: relative;
  min-height: 10.5rem;
  padding: 1.5rem;
  border: 1px solid var(--color-blue-border);
  background: linear-gradient(145deg, rgb(7 22 56 / 82%), rgb(8 10 16 / 88%));
  transition:
    border-color var(--duration-fast) var(--ease-ui),
    box-shadow var(--duration-fast) var(--ease-ui),
    transform var(--duration-fast) var(--ease-ui);
}

@media (hover: hover) and (pointer: fine) {
  .why-choose__card:hover {
    transform: translateY(-3px);
    border-color: var(--color-blue);
    box-shadow: var(--shadow-blue);
  }
}

.why-choose__number {
  display: inline-block;
  margin-bottom: 1.75rem;
  color: var(--color-gold);
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.why-choose__card-title {
  font-size: 1.25rem;
  line-height: 1.3;
}

.why-choose__card-description {
  margin-top: 0.65rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.why-choose__pending {
  display: grid;
  min-height: 11rem;
  align-content: center;
  justify-items: center;
  gap: 1rem;
  padding: 2rem;
  border: 1px dashed var(--color-blue);
  background: rgb(7 22 56 / 38%);
  color: var(--color-text-muted);
  text-align: center;
}

.why-choose__pending-mark {
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--color-gold);
  transform: rotate(45deg) scale(0.78);
}

.why-choose__action {
  display: flex;
  justify-content: center;
  margin-top: 2rem;
}

@media (max-width: 52rem) {
  .why-choose {
    padding-block: 3.25rem;
  }

  .why-choose__heading {
    margin-bottom: 2rem;
  }

  .why-choose__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .why-choose__list {
    grid-template-columns: minmax(0, 1fr);
  }

  .why-choose__card {
    min-height: 10rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .why-choose__card {
    transition: none;
  }
}
</style>
