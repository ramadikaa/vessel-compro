<script setup>
import AboutPreview from './components/sections/AboutPreview.vue'
import CallToAction from './components/sections/CallToAction.vue'
import FacilitiesPreview from './components/sections/FacilitiesPreview.vue'
import GalleryPreview from './components/sections/GalleryPreview.vue'
import HeroSection from './components/sections/HeroSection.vue'
import PricingPreview from './components/sections/PricingPreview.vue'
import WhyChoosePreview from './components/sections/WhyChoosePreview.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import SiteNavbar from './components/layout/SiteNavbar.vue'
</script>

<template>
  <SiteNavbar />
  <main>
    <HeroSection />
    <AboutPreview />
    <FacilitiesPreview />
    <WhyChoosePreview />
    <PricingPreview />
    <GalleryPreview />
    <CallToAction />
  </main>
  <SiteFooter />
</template>
