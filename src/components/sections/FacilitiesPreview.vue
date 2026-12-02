<script setup>
import { useId } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const headingId = useId()

defineProps({
  facilities: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: 'Explore the Facilities'
  },
  description: {
    type: String,
    default: 'Find verified information about the facilities available at Vessel Esport Arena.'
  },
  facilitiesHref: {
    type: String,
    default: '/facilities'
  }
})
</script>

<template>
  <section class="facilities-preview" :aria-labelledby="headingId">
    <PageContainer as="div" size="wide">
      <div class="facilities-preview__header">
        <div class="facilities-preview__intro">
          <p class="facilities-preview__eyebrow">FACILITIES</p>
          <h2 :id="headingId" class="facilities-preview__title">{{ title }}</h2>
          <p class="facilities-preview__description">{{ description }}</p>
        </div>
        <BaseButton :href="facilitiesHref" variant="secondary">
          Explore Facilities
        </BaseButton>
      </div>

      <ul v-if="facilities.length" class="facilities-preview__grid">
        <li
          v-for="facility in facilities"
          :key="facility.id"
          class="facility-card"
        >
          <div class="facility-card__media">
            <img
              v-if="facility.image"
              class="facility-card__image"
              :src="facility.image"
              :alt="facility.imageAlt || facility.name"
              loading="lazy"
            />
            <div v-else class="facility-card__image-placeholder" aria-hidden="true">
              <span>Image pending</span>
            </div>
          </div>
          <div class="facility-card__content">
            <h3 class="facility-card__title">{{ facility.name }}</h3>
            <p v-if="facility.description" class="facility-card__description">
              {{ facility.description }}
            </p>
          </div>
        </li>
      </ul>

      <div v-else class="facilities-preview__empty" role="status">
        <span class="facilities-preview__empty-mark" aria-hidden="true"></span>
        <p>Facility details will be added after confirmation.</p>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.facilities-preview {
  position: relative;
  overflow: hidden;
  padding-block: var(--section-padding-block);
  background:
    radial-gradient(ellipse at 86% 16%, rgb(22 73 184 / 13%), transparent 32rem),
    var(--color-navy);
}

.facilities-preview::before {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 8%) 50%, transparent 50.1%);
  content: '';
  pointer-events: none;
}

.facilities-preview > :deep(.container) {
  position: relative;
}

.facilities-preview__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.25rem;
}

.facilities-preview__intro {
  max-width: 46rem;
}

.facilities-preview__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.875rem;
  color: var(--color-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.facilities-preview__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  background: currentColor;
  content: '';
}

.facilities-preview__title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.facilities-preview__description {
  max-width: 38rem;
  margin-top: 1rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.facilities-preview__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.facility-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--color-blue-border);
  background: linear-gradient(155deg, rgb(8 10 16 / 64%), rgb(7 22 56 / 82%));
  transition:
    border-color var(--duration-fast) var(--ease-ui),
    box-shadow var(--duration-fast) var(--ease-ui),
    transform var(--duration-fast) var(--ease-ui);
}

@media (hover: hover) and (pointer: fine) {
  .facility-card:hover {
    transform: translateY(-3px);
    border-color: var(--color-blue);
    box-shadow: var(--shadow-blue);
  }
}

.facility-card__media {
  display: grid;
  min-height: 12rem;
  place-items: center;
  overflow: hidden;
  border-bottom: 1px solid var(--color-blue-border);
  background:
    radial-gradient(ellipse at center, rgb(22 73 184 / 18%), transparent 68%),
    repeating-linear-gradient(135deg, transparent 0 1.25rem, rgb(22 73 184 / 6%) 1.25rem 1.3rem);
}

.facility-card__image {
  width: 100%;
  height: 100%;
  min-height: 12rem;
  object-fit: cover;
}

.facility-card__image-placeholder {
  display: grid;
  min-height: 12rem;
  place-items: center;
  color: var(--color-text-muted);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.facility-card__content {
  padding: 1.25rem;
}

.facility-card__title {
  color: var(--color-white);
  font-size: 1.2rem;
  line-height: 1.3;
}

.facility-card__description {
  margin-top: 0.6rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.facilities-preview__empty {
  display: grid;
  min-height: 11rem;
  align-content: center;
  justify-items: center;
  gap: 1rem;
  padding: 2rem;
  border: 1px dashed var(--color-blue);
  background: rgb(8 10 16 / 38%);
  color: var(--color-text-muted);
  text-align: center;
}

.facilities-preview__empty-mark {
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--color-gold);
  clip-path: polygon(50% 0, 100% 20%, 88% 82%, 50% 100%, 12% 82%, 0 20%);
}

@media (max-width: 52rem) {
  .facilities-preview {
    padding-block: 3.25rem;
  }

  .facilities-preview__header {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.5rem;
  }

  .facilities-preview__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .facilities-preview__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .facility-card__media,
  .facility-card__image,
  .facility-card__image-placeholder {
    min-height: 14rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .facility-card {
    transition: none;
  }
}
</style>
