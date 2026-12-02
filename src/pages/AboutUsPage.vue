<script setup>
import { useId } from 'vue'
import vesselLogo from '../assets/logo-vessel.webp'
import BaseButton from '../components/ui/BaseButton.vue'
import PageContainer from '../components/ui/PageContainer.vue'
import PageHero from '../components/sections/PageHero.vue'
import { aboutUsContent } from '../data/about-us.js'

const introTitleId = useId()
const identityTitleId = useId()
const audienceTitleId = useId()
</script>

<template>
  <main class="about-page">
    <PageHero
      :eyebrow="aboutUsContent.hero.eyebrow"
      :title="aboutUsContent.hero.title"
      :description="aboutUsContent.hero.description"
      primary-label="Discover Our Identity"
      primary-href="#about-profile"
      secondary-label="Back to Home"
      secondary-href="/"
      :visual-image="vesselLogo"
      visual-alt="Vessel Esport Arena logo"
    />

    <section id="about-profile" class="about-page__introduction" :aria-labelledby="introTitleId">
      <PageContainer as="div">
        <div class="about-page__introduction-layout">
          <div class="about-page__introduction-heading">
            <p class="about-page__eyebrow">{{ aboutUsContent.introduction.eyebrow }}</p>
            <h2 :id="introTitleId" class="about-page__section-title">
              {{ aboutUsContent.introduction.title }}
            </h2>
          </div>
          <div class="about-page__introduction-copy">
            <p v-for="paragraph in aboutUsContent.introduction.paragraphs" :key="paragraph">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </PageContainer>
    </section>

    <section
      id="brand-identity"
      class="about-page__identity"
      :aria-labelledby="identityTitleId"
    >
      <PageContainer as="div">
        <div class="about-page__identity-layout">
          <div class="about-page__identity-copy">
            <p class="about-page__eyebrow">{{ aboutUsContent.identity.eyebrow }}</p>
            <h2 :id="identityTitleId" class="about-page__section-title">
              {{ aboutUsContent.identity.title }}
            </h2>
            <p class="about-page__body-copy">{{ aboutUsContent.identity.description }}</p>
          </div>

          <ul class="about-page__palette" aria-label="Vessel brand color palette">
            <li
              v-for="color in aboutUsContent.identity.colors"
              :key="color.token"
              class="about-page__palette-item"
            >
              <span
                class="about-page__swatch"
                :style="{ backgroundColor: `var(${color.token})` }"
                aria-hidden="true"
              ></span>
              <span>{{ color.name }}</span>
            </li>
          </ul>
        </div>
      </PageContainer>
    </section>

    <section class="about-page__audience" :aria-labelledby="audienceTitleId">
      <PageContainer as="div" size="narrow">
        <div class="about-page__audience-heading">
          <p class="about-page__eyebrow">{{ aboutUsContent.audience.eyebrow }}</p>
          <h2 :id="audienceTitleId" class="about-page__section-title">
            {{ aboutUsContent.audience.title }}
          </h2>
          <p class="about-page__body-copy">{{ aboutUsContent.audience.description }}</p>
        </div>

        <ul class="about-page__audience-list">
          <li v-for="(group, index) in aboutUsContent.audience.groups" :key="group">
            <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3>{{ group }}</h3>
          </li>
        </ul>
      </PageContainer>
    </section>

    <section class="about-page__cta" aria-label="Continue exploring Vessel Esport Arena">
      <PageContainer as="div">
        <div class="about-page__cta-panel">
          <div>
            <p class="about-page__eyebrow">KEEP EXPLORING</p>
            <h2 class="about-page__cta-title">Discover the Vessel identity.</h2>
          </div>
          <BaseButton href="#brand-identity" variant="secondary">Explore Brand Identity</BaseButton>
          <span class="about-page__cta-accent" aria-hidden="true"></span>
        </div>
      </PageContainer>
    </section>
  </main>
</template>

<style scoped>
.about-page__eyebrow {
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

.about-page__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  flex: 0 0 auto;
  background: currentColor;
  content: '';
}

.about-page__introduction,
.about-page__audience {
  padding-block: var(--section-padding-block);
}

.about-page__introduction {
  background:
    linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%),
    var(--color-obsidian);
}

.about-page__introduction-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
}

.about-page__section-title {
  max-width: 16ch;
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.about-page__introduction-copy {
  display: grid;
  gap: 1rem;
  max-width: 42rem;
  padding-top: 1.75rem;
  color: var(--color-text-muted);
  font-size: 1rem;
  line-height: 1.8;
}

.about-page__identity {
  padding-block: var(--section-padding-block);
  background:
    radial-gradient(ellipse at 88% 40%, rgb(22 73 184 / 13%), transparent 30rem),
    var(--color-navy);
}

.about-page__identity-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.9fr);
  align-items: center;
  gap: clamp(2.5rem, 6vw, 5rem);
}

.about-page__identity-copy {
  max-width: 42rem;
}

.about-page__body-copy {
  max-width: 42rem;
  margin-top: 1rem;
  color: var(--color-text-muted);
  line-height: 1.75;
}

.about-page__palette {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-page__palette-item {
  display: grid;
  gap: 0.65rem;
  color: var(--color-text-muted);
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1.35;
}

.about-page__swatch {
  min-height: 4.5rem;
  border: 1px solid rgb(245 245 242 / 20%);
}

.about-page__palette-item:last-child .about-page__swatch,
.about-page__palette-item:nth-last-child(2) .about-page__swatch {
  border-color: rgb(245 245 242 / 45%);
}

.about-page__audience {
  background: var(--color-obsidian);
}

.about-page__audience-heading {
  margin-bottom: 2rem;
  text-align: center;
}

.about-page__audience-heading .about-page__eyebrow {
  justify-content: center;
}

.about-page__audience-heading .about-page__section-title,
.about-page__audience-heading .about-page__body-copy {
  margin-inline: auto;
}

.about-page__audience-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-page__audience-list li {
  min-height: 9rem;
  padding: 1.25rem;
  border: 1px solid var(--color-blue-border);
  background: linear-gradient(145deg, rgb(7 22 56 / 82%), rgb(8 10 16 / 88%));
}

.about-page__audience-list span {
  display: inline-block;
  margin-bottom: 1.25rem;
  color: var(--color-gold);
  font-family: var(--font-heading);
  font-size: 0.9rem;
  font-weight: 700;
}

.about-page__audience-list h3 {
  font-size: 1.15rem;
  line-height: 1.3;
}

.about-page__cta {
  padding-bottom: clamp(2.75rem, 5.5vw, 4.5rem);
  background: var(--color-obsidian);
}

.about-page__cta-panel {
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

.about-page__cta-panel > div,
.about-page__cta-panel > :deep(.base-button) {
  position: relative;
  z-index: 1;
}

.about-page__cta-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  letter-spacing: -0.03em;
}

.about-page__cta-accent {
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
  .about-page__introduction-layout,
  .about-page__identity-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .about-page__introduction-layout {
    gap: 1rem;
  }

  .about-page__introduction-copy {
    padding-top: 0;
  }

  .about-page__identity-layout {
    gap: 2rem;
  }

  .about-page__audience-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .about-page__palette {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .about-page__audience-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .about-page__audience-list li {
    min-height: 7rem;
  }

  .about-page__cta-panel {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
