<script setup>
defineProps({
  as: {
    type: String,
    default: 'div'
  },
  size: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'wide', 'narrow'].includes(value)
  }
})
</script>

<template>
  <component :is="as" class="container" :class="`container--${size}`">
    <slot></slot>
  </component>
</template>
