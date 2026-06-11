<template>
    <div class="bg-gradient-to-r from-purple-900 to-purple-500 h-full min-h-screen">
        <Navbar bck="pink" ></Navbar>
        <div class="flex flex-col items-center  p-10 ">
          <div class="w-full md:w-3/4 bg-transparent">
            <h1 class="text-5xl font-bold mb-6 text-center text-white">{{ page.title1 }}</h1>
            <p v-for="(paragraph, idx) in page.paragraphs1" :key="`cuerpo-1-${idx}`" class="text-xl text-purple-200 mb-10 text-justify">{{ paragraph }}</p>
            <h2 class="text-4xl font-bold mb-6 text-center text-white">{{ page.title2 }}</h2>
            <p v-for="(paragraph, idx) in page.paragraphs2" :key="`cuerpo-2-${idx}`" class="text-xl text-purple-200 text-justify">{{ paragraph }}</p>
          </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Navbar from '~/components/Navbar.vue'
import { useContentData } from '~/composables/useContentData'
import { usePageSeo } from '~/composables/usePageSeo'

const { locale, t } = useI18n()
const { contentData } = useContentData(locale)
const page = computed(() => contentData.value.bodies)

const seo = usePageSeo({
  title: () => t('seo.bodies.title'),
  description: () => t('seo.bodies.description'),
  keywords: () => t('seo.bodies.keywords'),
  ogImage: () => t('seo.bodies.ogImage')
})

const articleSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: page.value?.title1 || t('seo.bodies.title'),
  description: t('seo.bodies.description'),
  inLanguage: seo.pageLanguage.value,
  mainEntityOfPage: seo.canonicalUrl.value,
  image: seo.ogImageUrl.value,
  author: {
    '@type': 'Person',
    name: t('seo.person.name')
  }
}))
const breadcrumbSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: t('nav.home'),
      item: seo.siteUrl.value
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: t('nav.reflections'),
      item: `${seo.siteUrl.value}/reflexiones`
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: page.value?.title1 || t('seo.bodies.title'),
      item: seo.canonicalUrl.value
    }
  ]
}))
const jsonLd = computed(() =>
  JSON.stringify([articleSchema.value, breadcrumbSchema.value])
)

useHead({
  script: [
    {
      key: 'ld-json-bodies',
      type: 'application/ld+json',
      children: jsonLd
    }
  ]
})
</script>

<style scoped>
  .fondo{
    background-image: linear-gradient(to right, #a855f7, #ec4899);
  }
</style>
