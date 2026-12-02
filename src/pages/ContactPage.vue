<script setup>
import { useId } from 'vue'
import BaseButton from '../components/ui/BaseButton.vue'
import PageHero from '../components/sections/PageHero.vue'
import PageContainer from '../components/ui/PageContainer.vue'
import { contactChannels, contactContent, visitDetails } from '../data/contact.js'

const informationTitleId = useId()
const categoriesTitleId = useId()
</script>

<template>
  <main class="contact-page">
    <PageHero
      :eyebrow="contactContent.hero.eyebrow"
      :title="contactContent.hero.title"
      :description="contactContent.hero.description"
      primary-label="View Contact Details"
      primary-href="#contact-information"
      secondary-label="Explore Facilities"
      secondary-href="/facilities"
      visual-label="Contact information status"
      status-label="Information status"
      status-title="Official details pending confirmation"
      status-note="Contact and visit details will be shared after verification."
    />

    <section
      id="contact-information"
      class="contact-page__information"
      :aria-labelledby="informationTitleId"
    >
      <PageContainer as="div">
        <header class="contact-page__information-header">
          <p class="contact-page__eyebrow">{{ contactContent.information.eyebrow }}</p>
          <h2 :id="informationTitleId" class="contact-page__section-title">
            {{ contactContent.information.title }}
          </h2>
          <p class="contact-page__information-description">
            {{ contactContent.information.description }}
          </p>
        </header>

        <div v-if="contactChannels.length || visitDetails.length" class="contact-page__details-grid">
          <article v-if="contactChannels.length" class="contact-page__detail-card">
            <h3>Contact channels</h3>
            <ul>
              <li v-for="channel in contactChannels" :key="channel.id">
                <span>{{ channel.label }}</span>
                <a v-if="channel.href" :href="channel.href">{{ channel.value }}</a>
                <p v-else>{{ channel.value }}</p>
              </li>
            </ul>
          </article>

          <article v-if="visitDetails.length" class="contact-page__detail-card">
            <h3>Visit information</h3>
            <dl>
              <div v-for="detail in visitDetails" :key="detail.id">
                <dt>{{ detail.label }}</dt>
                <dd>{{ detail.value }}</dd>
              </div>
            </dl>
          </article>
        </div>

        <div v-else class="contact-page__empty-state" role="status">
          <span class="contact-page__empty-mark" aria-hidden="true"></span>
          <div>
            <h3>{{ contactContent.emptyState.title }}</h3>
            <p>{{ contactContent.emptyState.description }}</p>
          </div>
        </div>
      </PageContainer>
    </section>

    <section class="contact-page__categories" :aria-labelledby="categoriesTitleId">
      <PageContainer as="div">
        <div class="contact-page__categories-heading">
          <p class="contact-page__eyebrow">WHAT YOU WILL FIND HERE</p>
          <h2 :id="categoriesTitleId" class="contact-page__section-title">
            Useful details for your next step
          </h2>
        </div>

        <ul class="contact-page__categories-list">
          <li v-for="(category, index) in contactContent.categories" :key="category.title">
            <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3>{{ category.title }}</h3>
            <p>{{ category.description }}</p>
          </li>
        </ul>
      </PageContainer>
    </section>

    <section class="contact-page__next-step" aria-label="Continue exploring Vessel Esport Arena">
      <PageContainer as="div">
        <div class="contact-page__next-panel">
          <div>
            <p class="contact-page__eyebrow">KEEP EXPLORING</p>
            <h2 class="contact-page__next-title">Discover what Vessel offers.</h2>
          </div>
          <BaseButton href="/facilities" variant="secondary">Explore Facilities</BaseButton>
          <span class="contact-page__next-accent" aria-hidden="true"></span>
        </div>
      </PageContainer>
    </section>
  </main>
</template>

<style scoped>
.contact-page__eyebrow {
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

.contact-page__eyebrow::before {
  width: 1.75rem;
  height: 2px;
  flex: 0 0 auto;
  background: currentColor;
  content: '';
}

.contact-page__information,
.contact-page__categories {
  padding-block: var(--section-padding-block);
}

.contact-page__information {
  background:
    linear-gradient(90deg, transparent 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%),
    var(--color-obsidian);
}

.contact-page__information-header {
  margin-bottom: 2rem;
}

.contact-page__section-title {
  font-size: clamp(2rem, 3.5vw, 3.25rem);
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
}

.contact-page__information-description {
  max-width: 42rem;
  margin-top: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.contact-page__details-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.contact-page__detail-card {
  padding: 1.5rem;
  border: 1px solid var(--color-blue-border);
  background: linear-gradient(155deg, rgb(7 22 56 / 82%), rgb(8 10 16 / 92%));
}

.contact-page__detail-card h3 {
  margin-bottom: 1.25rem;
  font-size: 1.25rem;
}

.contact-page__detail-card ul,
.contact-page__detail-card dl {
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
}

.contact-page__detail-card li,
.contact-page__detail-card dl > div {
  display: grid;
  gap: 0.35rem;
  padding-top: 1rem;
  border-top: 1px solid rgb(104 116 138 / 28%);
}

.contact-page__detail-card li:first-child,
.contact-page__detail-card dl > div:first-child {
  padding-top: 0;
  border-top: 0;
}

.contact-page__detail-card li span,
.contact-page__detail-card dt {
  color: var(--color-text-muted);
  font-size: 0.8rem;
  font-weight: 600;
}

.contact-page__detail-card li a,
.contact-page__detail-card li p,
.contact-page__detail-card dd {
  margin: 0;
  color: var(--color-white);
  line-height: 1.6;
}

.contact-page__detail-card li a:hover {
  color: var(--color-gold);
}

.contact-page__detail-card dd {
  margin: 0;
}

.contact-page__empty-state {
  display: flex;
  min-height: 14rem;
  align-items: center;
  gap: 1.5rem;
  padding: clamp(1.5rem, 4vw, 3rem);
  border: 1px dashed var(--color-blue);
  background: rgb(7 22 56 / 32%);
}

.contact-page__empty-mark {
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  border: 1px solid var(--color-gold);
  transform: rotate(45deg) scale(0.78);
}

.contact-page__empty-state h3 {
  font-size: 1.3rem;
  line-height: 1.3;
}

.contact-page__empty-state p {
  max-width: 40rem;
  margin-top: 0.5rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.contact-page__categories {
  background:
    radial-gradient(ellipse at 50% 0%, rgb(22 73 184 / 12%), transparent 34rem),
    var(--color-navy);
}

.contact-page__categories-heading {
  max-width: 42rem;
  margin-bottom: 2rem;
}

.contact-page__categories-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.contact-page__categories-list li {
  min-height: 11rem;
  padding: 1.25rem;
  border: 1px solid var(--color-blue-border);
  background: rgb(8 10 16 / 55%);
}

.contact-page__categories-list span {
  display: inline-block;
  margin-bottom: 1.5rem;
  color: var(--color-gold);
  font-family: var(--font-heading);
  font-size: 0.9rem;
  font-weight: 700;
}

.contact-page__categories-list h3 {
  font-size: 1.15rem;
  line-height: 1.3;
}

.contact-page__categories-list p {
  margin-top: 0.6rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.contact-page__next-step {
  padding-bottom: clamp(2.75rem, 5.5vw, 4.5rem);
  background: var(--color-obsidian);
}

.contact-page__next-panel {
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

.contact-page__next-panel > div,
.contact-page__next-panel > :deep(.base-button) {
  position: relative;
  z-index: 1;
}

.contact-page__next-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  letter-spacing: -0.03em;
}

.contact-page__next-accent {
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
  .contact-page__categories-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 36rem) {
  .contact-page__details-grid,
  .contact-page__categories-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .contact-page__empty-state {
    align-items: flex-start;
    flex-direction: column;
  }

  .contact-page__next-panel {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
