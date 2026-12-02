<script setup>
import { computed } from 'vue'

const props = defineProps({
  href: {
    type: String,
    default: ''
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'tertiary'].includes(value)
  },
  type: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit', 'reset'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const isLink = computed(() => Boolean(props.href))
const componentTag = computed(() => (isLink.value ? 'a' : 'button'))
</script>

<template>
  <component
    :is="componentTag"
    class="base-button"
    :class="[`base-button--${variant}`, { 'is-disabled': disabled }]"
    :href="isLink && !disabled ? href : undefined"
    :type="!isLink ? type : undefined"
    :disabled="!isLink ? disabled : undefined"
    :aria-disabled="isLink && disabled ? 'true' : undefined"
    :tabindex="isLink && disabled ? -1 : undefined"
  >
    <slot></slot>
  </component>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  min-height: 2.875rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1.15rem;
  border: 1px solid transparent;
  border-radius: 2px;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  transition:
    background-color var(--duration-fast) var(--ease-ui),
    border-color var(--duration-fast) var(--ease-ui),
    box-shadow var(--duration-fast) var(--ease-ui),
    color var(--duration-fast) var(--ease-ui);
}

.base-button--primary {
  border-color: var(--color-gold);
  background: var(--color-gold);
  color: var(--color-obsidian);
}

.base-button--primary:active:not(.is-disabled) {
  opacity: 0.86;
}

.base-button--secondary {
  border-color: var(--color-blue);
  background: var(--color-navy);
  color: var(--color-white);
}

.base-button--secondary:active:not(.is-disabled),
.base-button--tertiary:active:not(.is-disabled) {
  opacity: 0.82;
}

.base-button--tertiary {
  border-color: transparent;
  background: transparent;
  color: var(--color-white);
}

@media (hover: hover) and (pointer: fine) {
  .base-button--primary:hover:not(.is-disabled) {
    box-shadow: 0 0 20px rgb(242 197 34 / 20%);
    transform: translateY(-1px);
  }

  .base-button--secondary:hover:not(.is-disabled) {
    border-color: var(--color-gold);
    box-shadow: var(--shadow-blue);
  }

  .base-button--tertiary:hover:not(.is-disabled) {
    color: var(--color-gold);
  }
}

.base-button.is-disabled,
.base-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .base-button {
    transition: none;
  }
}
</style>
