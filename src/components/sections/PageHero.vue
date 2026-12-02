<script setup>
import { useId } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import PageContainer from '../ui/PageContainer.vue'

const props = defineProps({
  eyebrow: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  primaryLabel: {
    type: String,
    required: true
  },
  primaryHref: {
    type: String,
    required: true
  },
  secondaryLabel: {
    type: String,
    required: true
  },
  secondaryHref: {
    type: String,
    required: true
  },
  visualImage: {
    type: String,
    default: ''
  },
  visualAlt: {
    type: String,
    default: ''
  },
  visualLabel: {
    type: String,
    default: ''
  },
  statusLabel: {
    type: String,
    default: ''
  },
  statusTitle: {
    type: String,
    default: ''
  },
  statusNote: {
    type: String,
    default: ''
  }
})

const titleId = useId()
</script>

<template>
  <section class="page-hero" :aria-labelledby="titleId">
    <PageContainer as="div" size="wide">
      <div class="page-hero__layout">
        <div class="page-hero__content">
          <p class="page-hero__eyebrow">{{ props.eyebrow }}</p>
          <h1 :id="titleId" class="page-hero__title">{{ props.title }}</h1>
          <p class="page-hero__description">{{ props.description }}</p>

          <div class="page-hero__actions">
            <BaseButton :href="props.primaryHref">{{ props.primaryLabel }}</BaseButton>
            <BaseButton :href="props.secondaryHref" variant="secondary">
              {{ props.secondaryLabel }}
            </BaseButton>
          </div>
        </div>

        <div
          v-if="props.visualImage"
          class="page-hero__visual"
        >
          <img
            class="page-hero__image"
            :src="props.visualImage"
            :alt="props.visualAlt"
            fetchpriority="high"
          />
        </div>

        <aside
          v-else
          class="page-hero__status"
          :aria-label="props.visualLabel || undefined"
        >
          <span class="page-hero__status-mark" aria-hidden="true"></span>
          <p class="page-hero__status-label">{{ props.statusLabel }}</p>
          <p class="page-hero__status-title">{{ props.statusTitle }}</p>
          <p class="page-hero__status-note">{{ props.statusNote }}</p>
        </aside>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: clamp(2.75rem, 5vw, 4.5rem);
  border-bottom: 1px solid rgb(22 73 184 / 32%);
  background:
    radial-gradient(ellipse at 82% 48%, rgb(22 73 184 / 14%), transparent 29rem),
    linear-gradient(108deg, var(--color-navy), var(--color-obsidian) 74%);
}

.page-hero::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background:
    linear-gradient(90deg, transparent 0 49.9%, rgb(22 73 184 / 7%) 50%, transparent 50.1%),
    repeating-linear-gradient(135deg, transparent 0 2.5rem, rgb(22 73 184 / 3%) 2.5rem 2.55rem);
  content: '';
  pointer-events: none;
}

.page-hero__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(16rem, 0.7fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
}

.page-hero__content {
  max-width: 43rem;
}

.page-hero__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
  color: var(--color-gold);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.page-hero__eyebrow::before {
  width: 1.5rem;
  height: 2px;
  flex: 0 0 auto;
  background: currentColor;
  content: '';
}

.page-hero__title {
  max-width: 17ch;
  font-size: clamp(2.4rem, 5.1vw, 4.25rem);
  letter-spacing: -0.045em;
  line-height: 1;
  text-transform: uppercase;
  text-wrap: balance;
}

.page-hero__description {
  max-width: 39rem;
  margin-top: 1rem;
  color: var(--color-white);
  font-size: 1rem;
  line-height: 1.7;
}

.page-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.page-hero__visual,
.page-hero__status {
  position: relative;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--color-blue-border);
  background:
    radial-gradient(ellipse at 55% 40%, rgb(22 73 184 / 16%), transparent 65%),
    linear-gradient(145deg, rgb(7 22 56 / 82%), rgb(8 10 16 / 94%));
  box-shadow: var(--shadow-blue);
}

.page-hero__visual {
  display: grid;
  min-height: 17rem;
  place-items: center;
  padding: clamp(1rem, 2.5vw, 2rem);
}

.page-hero__visual::before,
.page-hero__status::before {
  position: absolute;
  top: -1px;
  left: -1px;
  width: 2rem;
  height: 2rem;
  border-top: 2px solid var(--color-gold);
  border-left: 2px solid var(--color-gold);
  content: '';
  pointer-events: none;
}

.page-hero__image {
  width: min(100%, 19rem);
  max-height: 17rem;
  object-fit: contain;
}

.page-hero__status {
  display: grid;
  min-height: 15rem;
  align-content: center;
  justify-items: start;
  gap: 0.7rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  border-left: 2px solid var(--color-gold);
}

.page-hero__status-mark {
  width: 1.5rem;
  height: 1.5rem;
  margin-bottom: 0.2rem;
  border: 1px solid var(--color-blue);
  transform: rotate(45deg);
}

.page-hero__status-label {
  color: var(--color-gold);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.page-hero__status-title {
  max-width: 20ch;
  color: var(--color-white);
  font-family: var(--font-heading);
  font-size: clamp(1.25rem, 2.2vw, 1.65rem);
  font-weight: 700;
  line-height: 1.2;
  text-wrap: balance;
}

.page-hero__status-note {
  max-width: 30rem;
  color: var(--color-text-muted);
  font-size: 0.88rem;
  line-height: 1.6;
}

@media (max-width: 52rem) {
  .page-hero__layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.75rem;
  }

  .page-hero__content {
    max-width: 42rem;
  }

  .page-hero__title {
    max-width: 15ch;
    font-size: clamp(2.25rem, 8vw, 3.75rem);
  }

  .page-hero__visual {
    min-height: clamp(13rem, 42vw, 17rem);
  }

  .page-hero__image {
    max-height: 14rem;
  }

  .page-hero__status {
    min-height: 0;
  }
}

@media (max-width: 36rem) {
  .page-hero {
    padding-block: 2.5rem;
  }

  .page-hero__title {
    font-size: clamp(2.125rem, 10vw, 3rem);
  }

  .page-hero__actions {
    align-items: stretch;
    flex-direction: column;
  }

  .page-hero__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>
