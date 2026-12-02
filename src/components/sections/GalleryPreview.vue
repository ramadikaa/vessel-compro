<script setup>
import { useId } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const headingId = useId()

defineProps({
  images: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: 'Gallery Preview'
  },
  description: {
    type: String,
    default: 'Approved photos of Vessel Esport Arena will be shown here.'
  },
  galleryHref: {
    type: String,
    default: '/gallery'
  }
})
</script>

<template>
  <section class="gallery-preview" :aria-labelledby="headingId">
    <PageContainer as="div" size="wide">
      <div class="gallery-preview__header">
        <div class="gallery-preview__intro">
          <p class="gallery-preview__eyebrow">GALLERY</p>
          <h2 :id="headingId" class="gallery-preview__title">{{ title }}</h2>
          <p class="gallery-preview__description">{{ description }}</p>
        </div>
        <BaseButton :href="galleryHref" variant="secondary">View Gallery</BaseButton>
      </div>

      <ul v-if="images.length" class="gallery-preview__grid">
        <li v-for="image in images" :key="image.id" class="gallery-card">
          <figure class="gallery-card__figure">
            <img
              v-if="image.src"
              class="gallery-card__image"
              :src="image.src"
              :alt="image.alt || image.caption || 'Vessel Esport Arena gallery image'"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="gallery-card__image-pending" aria-hidden="true">
              <span>Approved image pending</span>
            </div>
            <figcaption v-if="image.caption" class="gallery-card__caption">
              {{ image.caption }}
            </figcaption>
          </figure>
        </li>
      </ul>

      <div v-else class="gallery-preview__empty" role="status">
        <span class="gallery-preview__empty-mark" aria-hidden="true"></span>
        <p>Gallery images will appear here after approved assets are provided.</p>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.gallery-preview {
  position: relative;
  overflow: hidden;
  padding-block: var(--section-padding-block);
  background:
    radial-gradient(ellipse at 18% 0%, rgb(22 73 184 / 13%), transparent 34rem),
    var(--color-navy);
}

.gallery-preview::before {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%);
  content: '';
  pointer-events: none;
}

.gallery-preview > :deep(.container) {
  position: relative;
}

.gallery-preview__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.25rem;
}

.gallery-preview__intro {
  max-width: 46rem;
}

.gallery-preview__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.875rem;
  color: var(--color-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.gallery-preview__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  background: currentColor;
  content: '';
}

.gallery-preview__title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.gallery-preview__description {
  max-width: 38rem;
  margin-top: 1rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.gallery-preview__grid {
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
  min-height: 12rem;
  aspect-ratio: 4 / 3;
  align-content: end;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--color-blue-border);
  background:
    radial-gradient(ellipse at center, rgb(22 73 184 / 16%), transparent 68%),
    var(--color-obsidian);
  transition:
    border-color var(--duration-fast) var(--ease-ui),
    box-shadow var(--duration-fast) var(--ease-ui),
    transform var(--duration-fast) var(--ease-ui);
}

@media (hover: hover) and (pointer: fine) {
  .gallery-card__figure:hover {
    transform: translateY(-3px);
    border-color: var(--color-blue);
    box-shadow: var(--shadow-blue);
  }
}

.gallery-card__image,
.gallery-card__image-pending {
  width: 100%;
  height: 100%;
  min-height: 12rem;
  grid-area: 1 / 1;
}

.gallery-card__image {
  object-fit: cover;
}

.gallery-card__image-pending {
  display: grid;
  place-items: center;
  border: 1px dashed var(--color-blue);
  color: var(--color-text-muted);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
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

.gallery-preview__empty {
  display: grid;
  min-height: 13rem;
  align-content: center;
  justify-items: center;
  gap: 1rem;
  padding: 2rem;
  border: 1px dashed var(--color-blue);
  background: rgb(8 10 16 / 38%);
  color: var(--color-text-muted);
  text-align: center;
}

.gallery-preview__empty-mark {
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--color-gold);
  transform: rotate(45deg) scale(0.78);
}

@media (max-width: 52rem) {
  .gallery-preview {
    padding-block: 3.25rem;
  }

  .gallery-preview__header {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.5rem;
  }

  .gallery-preview__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .gallery-preview__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-card__figure {
    transition: none;
  }
}
</style>
