import { createRouter, createWebHistory } from 'vue-router'
import AboutUsPage from '../pages/AboutUsPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import FacilitiesPage from '../pages/FacilitiesPage.vue'
import GalleryPage from '../pages/GalleryPage.vue'
import HomePage from '../pages/HomePage.vue'
import PricingPage from '../pages/PricingPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
      meta: { title: 'Home | Vessel Esport Arena' }
    },
    {
      path: '/about-us',
      name: 'about-us',
      component: AboutUsPage,
      meta: { title: 'About Us | Vessel Esport Arena' }
    },
    {
      path: '/facilities',
      name: 'facilities',
      component: FacilitiesPage,
      meta: { title: 'Facilities | Vessel Esport Arena' }
    },
    {
      path: '/pricing',
      name: 'pricing',
      component: PricingPage,
      meta: { title: 'Pricing | Vessel Esport Arena' }
    },
    {
      path: '/gallery',
      name: 'gallery',
      component: GalleryPage,
      meta: { title: 'Gallery | Vessel Esport Arena' }
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactPage,
      meta: { title: 'Contact | Vessel Esport Arena' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'home' }
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
