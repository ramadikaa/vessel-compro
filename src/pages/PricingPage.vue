<script setup>
import { useId } from 'vue'
import BaseButton from '../components/ui/BaseButton.vue'
import PageHero from '../components/sections/PageHero.vue'
import PageContainer from '../components/ui/PageContainer.vue'
import { pricingContent, pricingPlans } from '../data/pricing.js'

const directoryTitleId = useId()
const detailsTitleId = useId()
</script>

<template>
  <main class="pricing-page">
    <PageHero
      :eyebrow="pricingContent.hero.eyebrow"
      :title="pricingContent.hero.title"
      :description="pricingContent.hero.description"
      primary-label="View Pricing Details"
      primary-href="#pricing-directory"
      secondary-label="Explore Facilities"
      secondary-href="/facilities"
      visual-label="Pricing information status"
      status-label="Information status"
      status-title="Rates pending confirmation"
      status-note="Only confirmed prices and package terms will be published."
    />

    <section
      id="pricing-directory"
      class="pricing-page__directory"
      :aria-labelledby="directoryTitleId"
    >
      <PageContainer as="div">
        <header class="pricing-page__directory-header">
          <div>
            <p class="pricing-page__eyebrow">{{ pricingContent.directory.eyebrow }}</p>
            <h2 :id="directoryTitleId" class="pricing-page__section-title">
              {{ pricingContent.directory.title }}
            </h2>
            <p class="pricing-page__directory-description">
              {{ pricingContent.directory.description }}
            </p>
          </div>
        </header>

        <ul v-if="pricingPlans.length" class="pricing-page__grid">
          <li
            v-for="plan in pricingPlans"
            :key="plan.id"
            class="pricing-card"
            :class="{ 'pricing-card--featured': plan.featured }"
          >
            <h3 class="pricing-card__name">{{ plan.name }}</h3>
            <p class="pricing-card__price">
              <span>{{ plan.priceLabel }}</span>
              <span v-if="plan.priceUnit" class="pricing-card__unit">{{ plan.priceUnit }}</span>
            </p>
            <p v-if="plan.description" class="pricing-card__description">
              {{ plan.description }}
            </p>
            <p v-if="plan.terms" class="pricing-card__terms">{{ plan.terms }}</p>
          </li>
        </ul>

        <div v-else class="pricing-page__empty-state" role="status">
          <span class="pricing-page__empty-mark" aria-hidden="true"></span>
          <div>
            <h3>{{ pricingContent.emptyState.title }}</h3>
            <p>{{ pricingContent.emptyState.description }}</p>
          </div>
        </div>
      </PageContainer>
    </section>

    <section class="pricing-page__details" :aria-labelledby="detailsTitleId">
      <PageContainer as="div">
        <div class="pricing-page__details-heading">
          <p class="pricing-page__eyebrow">CLEAR PRICING</p>
          <h2 :id="detailsTitleId" class="pricing-page__section-title">
            What each listing will include
          </h2>
        </div>

        <ul class="pricing-page__details-list">
          <li v-for="(detail, index) in pricingContent.details" :key="detail.title">
            <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3>{{ detail.title }}</h3>
            <p>{{ detail.description }}</p>
          </li>
        </ul>
      </PageContainer>
    </section>

    <section class="pricing-page__next-step" aria-label="Continue exploring Vessel Esport Arena">
      <PageContainer as="div">
        <div class="pricing-page__next-panel">
          <div>
            <p class="pricing-page__eyebrow">KEEP EXPLORING</p>
            <h2 class="pricing-page__next-title">Learn about the facilities.</h2>
          </div>
          <BaseButton href="/facilities" variant="secondary">Explore Facilities</BaseButton>
          <span class="pricing-page__next-accent" aria-hidden="true"></span>
        </div>
      </PageContainer>
    </section>
  </main>
</template>

<style scoped>
.pricing-page__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
  color: var(--color-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.pricing-page__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  flex: 0 0 auto;
  background: currentColor;
  content: '';
}

.pricing-page__directory {
  padding-block: var(--section-padding-block);
  background:
    linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%),
    var(--color-obsidian);
}

.pricing-page__directory-header {
  margin-bottom: 2rem;
}

.pricing-page__section-title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.pricing-page__directory-description {
  max-width: 42rem;
  margin-top: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.pricing-page__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pricing-card {
  min-width: 0;
  min-height: 14rem;
  padding: 1.5rem;
  border: 1px solid var(--color-blue-border);
  background: linear-gradient(155deg, rgb(7 22 56 / 82%), rgb(8 10 16 / 92%));
}

.pricing-card--featured {
  border-color: var(--color-gold);
}

.pricing-card__name {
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

.pricing-page__empty-state {
  display: flex;
  min-height: 14rem;
  align-items: center;
  gap: 1.5rem;
  padding: clamp(1.5rem, 4vw, 3rem);
  border: 1px dashed var(--color-blue);
  background: rgb(7 22 56 / 32%);
}

.pricing-page__empty-mark {
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  border: 1px solid var(--color-gold);
  transform: rotate(45deg) scale(0.78);
}

.pricing-page__empty-state h3 {
  font-size: 1.3rem;
  line-height: 1.3;
}

.pricing-page__empty-state p {
  max-width: 40rem;
  margin-top: 0.5rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.pricing-page__details {
  padding-block: var(--section-padding-block);
  background:
    radial-gradient(ellipse at 50% 0%, rgb(22 73 184 / 12%), transparent 34rem),
    var(--color-navy);
}

.pricing-page__details-heading {
  max-width: 42rem;
  margin-bottom: 2rem;
}

.pricing-page__details-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pricing-page__details-list li {
  min-height: 11rem;
  padding: 1.25rem;
  border: 1px solid var(--color-blue-border);
  background: rgb(8 10 16 / 55%);
}

.pricing-page__details-list span {
  display: inline-block;
  margin-bottom: 1.5rem;
  color: var(--color-gold);
  font-family: var(--font-heading);
  font-size: 0.9rem;
  font-weight: 700;
}

.pricing-page__details-list h3 {
  font-size: 1.15rem;
  line-height: 1.3;
}

.pricing-page__details-list p {
  margin-top: 0.6rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.pricing-page__next-step {
  padding-bottom: clamp(2.75rem, 5.5vw, 4.5rem);
  background: var(--color-obsidian);
}

.pricing-page__next-panel {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  overflow: hidden;
  padding: clamp(1.75rem, 4vw, 3.5rem);
  border: 1px solid var(--color-blue-border);
  background:
    radial-gradient(ellipse at 86% 50%, rgb(22 73 184 / 23%), transparent 28rem),
    linear-gradient(110deg, var(--color-navy), var(--color-obsidian));
  box-shadow: var(--shadow-blue);
}

.pricing-page__next-panel > div,
.pricing-page__next-panel > :deep(.base-button) {
  position: relative;
  z-index: 1;
}

.pricing-page__next-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  letter-spacing: -0.03em;
}

.pricing-page__next-accent {
  position: absolute;
  right: -3rem;
  bottom: -7rem;
  width: 17rem;
  height: 17rem;
  border: 1px solid rgb(22 73 184 / 38%);
  transform: rotate(45deg);
  pointer-events: none;
}

@media (max-width: 52rem) {
  .pricing-page__grid,
  .pricing-page__details-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .pricing-page__grid,
  .pricing-page__details-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .pricing-page__empty-state {
    align-items: flex-start;
    flex-direction: column;
  }

  .pricing-page__next-panel {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
