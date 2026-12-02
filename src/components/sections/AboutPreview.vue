<script setup>
import { useId } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const headingId = useId()

defineProps({
  eyebrow: {
    type: String,
    default: 'ABOUT US'
  },
  title: {
    type: String,
    default: 'About Vessel Esport Arena'
  },
  description: {
    type: String,
    default: 'Discover the story, purpose, and identity behind Vessel Esport Arena.'
  },
  visualSrc: {
    type: String,
    default: ''
  },
  visualAlt: {
    type: String,
    default: 'Vessel Esport Arena story visual'
  },
  aboutHref: {
    type: String,
    default: '/about-us'
  }
})
</script>

<template>
  <section class="about-preview" :aria-labelledby="headingId">
    <PageContainer as="div" size="wide">
      <div class="about-preview__layout">
        <div class="about-preview__content">
          <p class="about-preview__eyebrow">{{ eyebrow }}</p>
          <h2 :id="headingId" class="about-preview__title">{{ title }}</h2>
          <p class="about-preview__description">{{ description }}</p>
          <BaseButton :href="aboutHref" variant="secondary">Read About Us</BaseButton>
        </div>

        <div class="about-preview__visual">
          <img
            v-if="visualSrc"
            class="about-preview__image"
            :src="visualSrc"
            :alt="visualAlt"
            loading="lazy"
          />
          <div
            v-else
            class="about-preview__visual-placeholder"
            role="img"
            aria-label="Approved Vessel Esport Arena story image has not been provided"
          >
            <span class="about-preview__placeholder-label">Our story</span>
            <span class="about-preview__placeholder-note">Approved visual asset pending</span>
          </div>
          <span class="about-preview__visual-mark" aria-hidden="true"></span>
        </div>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-preview {
  position: relative;
  overflow: hidden;
  padding-block: var(--section-padding-block);
  background:
    linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 8%) 50%, transparent 50.1%),
    var(--color-obsidian);
}

.about-preview__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2.5rem, 6vw, 5rem);
}

.about-preview__content {
  grid-column: 2;
  grid-row: 1;
  max-width: 39rem;
}

.about-preview__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  color: var(--color-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.about-preview__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  background: currentColor;
  content: '';
}

.about-preview__title {
  max-width: 14ch;
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.about-preview__description {
  max-width: 34rem;
  margin-block: 1.25rem 1.75rem;
  color: var(--color-text-muted);
  font-size: 1rem;
  line-height: 1.75;
}

.about-preview__visual {
  position: relative;
  display: grid;
  min-height: 19rem;
  grid-column: 1;
  grid-row: 1;
  place-items: center;
  padding: clamp(1rem, 3vw, 2rem);
  border: 1px solid var(--color-blue-border);
  background:
    radial-gradient(ellipse at 42% 52%, rgb(22 73 184 / 19%), transparent 58%),
    linear-gradient(145deg, var(--color-navy), var(--color-obsidian));
  box-shadow: var(--shadow-blue);
}

.about-preview__visual::before,
.about-preview__visual::after {
  position: absolute;
  width: 2rem;
  height: 2rem;
  border-color: var(--color-gold);
  border-style: solid;
  content: '';
  pointer-events: none;
}

.about-preview__visual::before {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.about-preview__visual::after {
  right: -1px;
  bottom: -1px;
  border-width: 0 2px 2px 0;
}

.about-preview__image {
  width: 100%;
  max-height: 24rem;
  object-fit: cover;
}

.about-preview__visual-placeholder {
  display: grid;
  width: min(100%, 30rem);
  min-height: 17rem;
  align-content: center;
  justify-items: center;
  gap: 0.75rem;
  border: 1px dashed var(--color-blue);
  background:
    linear-gradient(135deg, transparent 49.8%, rgb(22 73 184 / 18%) 50%, transparent 50.2%),
    repeating-linear-gradient(45deg, transparent 0 1.5rem, rgb(22 73 184 / 6%) 1.5rem 1.56rem);
  text-align: center;
}

.about-preview__placeholder-label {
  color: var(--color-white);
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.about-preview__placeholder-note {
  color: var(--color-gold);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.about-preview__visual-mark {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  width: 1rem;
  height: 1rem;
  border-right: 1px solid var(--color-blue);
  border-bottom: 1px solid var(--color-blue);
}

@media (max-width: 52rem) {
  .about-preview {
    padding-block: 3.25rem;
  }

  .about-preview__layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }

  .about-preview__content,
  .about-preview__visual {
    grid-column: 1;
  }

  .about-preview__content {
    grid-row: 1;
  }

  .about-preview__visual {
    min-height: clamp(15rem, 54vw, 20rem);
    grid-row: 2;
  }

  .about-preview__visual-placeholder {
    min-height: clamp(13rem, 48vw, 18rem);
  }
}
</style>
