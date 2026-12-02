<script setup>
import { useId } from 'vue'
import BaseButton from '../components/ui/BaseButton.vue'
import PageHero from '../components/sections/PageHero.vue'
import PageContainer from '../components/ui/PageContainer.vue'
import { galleryContent, galleryItems } from '../data/gallery.js'

const collectionTitleId = useId()
</script>

<template>
  <main class="gallery-page">
    <PageHero
      :eyebrow="galleryContent.hero.eyebrow"
      :title="galleryContent.hero.title"
      :description="galleryContent.hero.description"
      primary-label="View Gallery"
      primary-href="#gallery-collection"
      secondary-label="Explore Facilities"
      secondary-href="/facilities"
      visual-label="Gallery media status"
      status-label="Media status"
      status-title="Approved images pending"
      status-note="Only imagery approved for publication will be shown."
    />

    <section
      id="gallery-collection"
      class="gallery-page__collection"
      :aria-labelledby="collectionTitleId"
    >
      <PageContainer as="div">
        <header class="gallery-page__collection-header">
          <div>
            <p class="gallery-page__eyebrow">{{ galleryContent.collection.eyebrow }}</p>
            <h2 :id="collectionTitleId" class="gallery-page__section-title">
              {{ galleryContent.collection.title }}
            </h2>
            <p class="gallery-page__collection-description">
              {{ galleryContent.collection.description }}
            </p>
          </div>
        </header>

        <ul v-if="galleryItems.length" class="gallery-page__grid">
          <li v-for="item in galleryItems" :key="item.id" class="gallery-card">
            <figure class="gallery-card__figure">
              <img
                class="gallery-card__image"
                :src="item.src"
                :alt="item.alt"
                loading="lazy"
                decoding="async"
              />
              <figcaption v-if="item.caption" class="gallery-card__caption">
                {{ item.caption }}
              </figcaption>
            </figure>
          </li>
        </ul>

        <div v-else class="gallery-page__empty-state" role="status">
          <span class="gallery-page__empty-mark" aria-hidden="true"></span>
          <div>
            <h3>{{ galleryContent.emptyState.title }}</h3>
            <p>{{ galleryContent.emptyState.description }}</p>
          </div>
        </div>
      </PageContainer>
    </section>

    <section class="gallery-page__next-step" aria-label="Continue exploring Vessel Esport Arena">
      <PageContainer as="div">
        <div class="gallery-page__next-panel">
          <div>
            <p class="gallery-page__eyebrow">KEEP EXPLORING</p>
            <h2 class="gallery-page__next-title">Learn more about the facilities.</h2>
          </div>
          <BaseButton href="/facilities" variant="secondary">Explore Facilities</BaseButton>
          <span class="gallery-page__next-accent" aria-hidden="true"></span>
        </div>
      </PageContainer>
    </section>
  </main>
</template>

<style scoped>
.gallery-page__eyebrow {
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

.gallery-page__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  flex: 0 0 auto;
  background: currentColor;
  content: '';
}

.gallery-page__collection {
  padding-block: var(--section-padding-block);
  background:
    linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%),
    var(--color-obsidian);
}

.gallery-page__collection-header {
  margin-bottom: 2rem;
}

.gallery-page__section-title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.gallery-page__collection-description {
  max-width: 42rem;
  margin-top: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.gallery-page__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.gallery-card {
  min-width: 0;
}

.gallery-card__figure {
  position: relative;
  display: grid;
  min-height: 14rem;
  aspect-ratio: 4 / 3;
  align-content: end;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--color-blue-border);
  background:
    radial-gradient(ellipse at center, rgb(22 73 184 / 16%), transparent 68%),
    var(--color-navy);
}

.gallery-card__image {
  width: 100%;
  height: 100%;
  min-height: 14rem;
  grid-area: 1 / 1;
  object-fit: cover;
}

.gallery-card__caption {
  z-index: 1;
  grid-area: 1 / 1;
  align-self: end;
  padding: 2.25rem 1rem 1rem;
  background: linear-gradient(transparent, rgb(8 10 16 / 90%));
  color: var(--color-white);
  font-size: 0.9rem;
  font-weight: 600;
}

.gallery-page__empty-state {
  display: flex;
  min-height: 14rem;
  align-items: center;
  gap: 1.5rem;
  padding: clamp(1.5rem, 4vw, 3rem);
  border: 1px dashed var(--color-blue);
  background: rgb(7 22 56 / 32%);
}

.gallery-page__empty-mark {
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  border: 1px solid var(--color-gold);
  transform: rotate(45deg) scale(0.78);
}

.gallery-page__empty-state h3 {
  font-size: 1.3rem;
  line-height: 1.3;
}

.gallery-page__empty-state p {
  max-width: 40rem;
  margin-top: 0.5rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.gallery-page__next-step {
  padding-bottom: clamp(2.75rem, 5.5vw, 4.5rem);
  background: var(--color-obsidian);
}

.gallery-page__next-panel {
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

.gallery-page__next-panel > div,
.gallery-page__next-panel > :deep(.base-button) {
  position: relative;
  z-index: 1;
}

.gallery-page__next-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  letter-spacing: -0.03em;
}

.gallery-page__next-accent {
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
  .gallery-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .gallery-page__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .gallery-page__empty-state {
    align-items: flex-start;
    flex-direction: column;
  }

  .gallery-page__next-panel {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
