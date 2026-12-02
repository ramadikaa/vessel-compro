<script setup>
import { useId } from 'vue'
import BaseButton from '../components/ui/BaseButton.vue'
import PageHero from '../components/sections/PageHero.vue'
import PageContainer from '../components/ui/PageContainer.vue'
import { facilities, facilitiesContent } from '../data/facilities.js'

const directoryTitleId = useId()
</script>

<template>
  <main class="facilities-page">
    <PageHero
      :eyebrow="facilitiesContent.hero.eyebrow"
      :title="facilitiesContent.hero.title"
      :description="facilitiesContent.hero.description"
      primary-label="View Facility Information"
      primary-href="#facility-directory"
      secondary-label="About Vessel"
      secondary-href="/about-us"
      visual-label="Facility information status"
      status-label="Information status"
      status-title="Details pending confirmation"
      status-note="Only verified facility information will be published here."
    />

    <section
      id="facility-directory"
      class="facilities-page__directory"
      :aria-labelledby="directoryTitleId"
    >
      <PageContainer as="div">
        <header class="facilities-page__directory-header">
          <div>
            <p class="facilities-page__eyebrow">{{ facilitiesContent.directory.eyebrow }}</p>
            <h2 :id="directoryTitleId" class="facilities-page__section-title">
              {{ facilitiesContent.directory.title }}
            </h2>
            <p class="facilities-page__directory-description">
              {{ facilitiesContent.directory.description }}
            </p>
          </div>
        </header>

        <ul v-if="facilities.length" class="facilities-page__grid">
          <li v-for="facility in facilities" :key="facility.id" class="facility-card">
            <div v-if="facility.image" class="facility-card__media">
              <img
                class="facility-card__image"
                :src="facility.image"
                :alt="facility.imageAlt || facility.name"
                loading="lazy"
              />
            </div>
            <div class="facility-card__content">
              <h3 class="facility-card__title">{{ facility.name }}</h3>
              <p v-if="facility.description" class="facility-card__description">
                {{ facility.description }}
              </p>
              <p v-if="facility.details" class="facility-card__details">{{ facility.details }}</p>
            </div>
          </li>
        </ul>

        <div v-else class="facilities-page__empty-state" role="status">
          <span class="facilities-page__empty-mark" aria-hidden="true"></span>
          <div>
            <h3>{{ facilitiesContent.emptyState.title }}</h3>
            <p>{{ facilitiesContent.emptyState.description }}</p>
          </div>
        </div>
      </PageContainer>
    </section>

    <section class="facilities-page__next-step" aria-label="Continue exploring Vessel Esport Arena">
      <PageContainer as="div">
        <div class="facilities-page__next-panel">
          <div>
            <p class="facilities-page__eyebrow">KEEP EXPLORING</p>
            <h2 class="facilities-page__next-title">Get to know Vessel.</h2>
          </div>
          <BaseButton href="/about-us" variant="secondary">Read About Us</BaseButton>
          <span class="facilities-page__next-accent" aria-hidden="true"></span>
        </div>
      </PageContainer>
    </section>
  </main>
</template>

<style scoped>
.facilities-page__eyebrow {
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

.facilities-page__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  flex: 0 0 auto;
  background: currentColor;
  content: '';
}

.facilities-page__directory {
  padding-block: var(--section-padding-block);
  background:
    linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%),
    var(--color-obsidian);
}

.facilities-page__directory-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2rem;
}

.facilities-page__section-title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.facilities-page__directory-description {
  max-width: 42rem;
  margin-top: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.facilities-page__grid {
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

.facility-card__content {
  padding: 1.25rem;
}

.facility-card__title {
  font-size: 1.2rem;
  line-height: 1.3;
}

.facility-card__description,
.facility-card__details {
  margin-top: 0.65rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.facility-card__details {
  padding-top: 0.75rem;
  border-top: 1px solid rgb(104 116 138 / 28%);
}

.facilities-page__empty-state {
  display: flex;
  min-height: 14rem;
  align-items: center;
  gap: 1.5rem;
  padding: clamp(1.5rem, 4vw, 3rem);
  border: 1px dashed var(--color-blue);
  background: rgb(7 22 56 / 32%);
}

.facilities-page__empty-mark {
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  border: 1px solid var(--color-gold);
  transform: rotate(45deg) scale(0.78);
}

.facilities-page__empty-state h3 {
  font-size: 1.3rem;
  line-height: 1.3;
}

.facilities-page__empty-state p {
  max-width: 40rem;
  margin-top: 0.5rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.facilities-page__next-step {
  padding-bottom: clamp(2.75rem, 5.5vw, 4.5rem);
  background: var(--color-obsidian);
}

.facilities-page__next-panel {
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

.facilities-page__next-panel > div,
.facilities-page__next-panel > :deep(.base-button) {
  position: relative;
  z-index: 1;
}

.facilities-page__next-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  letter-spacing: -0.03em;
}

.facilities-page__next-accent {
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
  .facilities-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .facilities-page__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .facilities-page__empty-state {
    align-items: flex-start;
    flex-direction: column;
  }

  .facilities-page__next-panel {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
