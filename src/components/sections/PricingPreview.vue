<script setup>
import { useId } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const headingId = useId()

defineProps({
  plans: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: 'Pricing Preview'
  },
  description: {
    type: String,
    default: 'Review verified prices and package details for Vessel Esport Arena.'
  },
  pricingHref: {
    type: String,
    default: '/pricing'
  }
})
</script>

<template>
  <section class="pricing-preview" :aria-labelledby="headingId">
    <PageContainer as="div" size="wide">
      <div class="pricing-preview__header">
        <div class="pricing-preview__intro">
          <p class="pricing-preview__eyebrow">PRICING</p>
          <h2 :id="headingId" class="pricing-preview__title">{{ title }}</h2>
          <p class="pricing-preview__description">{{ description }}</p>
        </div>
        <BaseButton :href="pricingHref" variant="secondary">View Pricing</BaseButton>
      </div>

      <ul v-if="plans.length" class="pricing-preview__grid">
        <li
          v-for="plan in plans"
          :key="plan.id"
          class="pricing-card"
          :class="{ 'pricing-card--featured': plan.featured }"
        >
          <p class="pricing-card__name">{{ plan.name }}</p>

          <p v-if="plan.priceLabel" class="pricing-card__price">
            <span>{{ plan.priceLabel }}</span>
            <span v-if="plan.priceUnit" class="pricing-card__unit">{{ plan.priceUnit }}</span>
          </p>
          <p v-else class="pricing-card__pending">Price pending confirmation</p>

          <p v-if="plan.description" class="pricing-card__description">
            {{ plan.description }}
          </p>
          <p v-if="plan.terms" class="pricing-card__terms">{{ plan.terms }}</p>
        </li>
      </ul>

      <div v-else class="pricing-preview__empty" role="status">
        <span class="pricing-preview__empty-mark" aria-hidden="true"></span>
        <p>Pricing details will appear here after they are confirmed.</p>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.pricing-preview {
  position: relative;
  overflow: hidden;
  padding-block: var(--section-padding-block);
  background:
    radial-gradient(ellipse at 82% 10%, rgb(22 73 184 / 14%), transparent 34rem),
    var(--color-obsidian);
}

.pricing-preview::before {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%);
  content: '';
  pointer-events: none;
}

.pricing-preview > :deep(.container) {
  position: relative;
}

.pricing-preview__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.25rem;
}

.pricing-preview__intro {
  max-width: 46rem;
}

.pricing-preview__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.875rem;
  color: var(--color-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.pricing-preview__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  background: currentColor;
  content: '';
}

.pricing-preview__title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.pricing-preview__description {
  max-width: 38rem;
  margin-top: 1rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.pricing-preview__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pricing-card {
  position: relative;
  min-width: 0;
  min-height: 12.5rem;
  padding: 1.5rem;
  border: 1px solid var(--color-blue-border);
  background: linear-gradient(155deg, rgb(7 22 56 / 82%), rgb(8 10 16 / 92%));
  transition:
    border-color var(--duration-fast) var(--ease-ui),
    box-shadow var(--duration-fast) var(--ease-ui),
    transform var(--duration-fast) var(--ease-ui);
}

@media (hover: hover) and (pointer: fine) {
  .pricing-card:hover {
    transform: translateY(-3px);
    border-color: var(--color-blue);
    box-shadow: var(--shadow-blue);
  }
}

.pricing-card--featured {
  border-color: var(--color-gold);
}

.pricing-card__name {
  color: var(--color-white);
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
}

.pricing-card__price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem;
  margin-top: 1.5rem;
  color: var(--color-gold);
  font-family: var(--font-heading);
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  line-height: 1.2;
}

.pricing-card__unit {
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 500;
}

.pricing-card__pending {
  margin-top: 1.5rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.pricing-card__description,
.pricing-card__terms {
  margin-top: 1rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.pricing-card__terms {
  padding-top: 0.85rem;
  border-top: 1px solid rgb(104 116 138 / 28%);
  font-size: 0.8rem;
}

.pricing-preview__empty {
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

.pricing-preview__empty-mark {
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--color-gold);
  transform: rotate(45deg) scale(0.78);
}

@media (max-width: 52rem) {
  .pricing-preview {
    padding-block: 3.25rem;
  }

  .pricing-preview__header {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.5rem;
  }

  .pricing-preview__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .pricing-preview__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pricing-card {
    transition: none;
  }
}
</style>
