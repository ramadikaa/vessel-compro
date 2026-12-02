<script setup>
import { watchEffect } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import SiteFooter from './components/layout/SiteFooter.vue'
import SiteNavbar from './components/layout/SiteNavbar.vue'

const route = useRoute()

watchEffect(() => {
  document.title = route.meta.title || 'Vessel Esport Arena'
})
</script>

<template>
  <SiteNavbar :active-href="route.path" />
  <RouterView />
  <SiteFooter />
</template>
