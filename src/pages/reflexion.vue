<template>
  <div class="article-page font-body">
    <Navbar top-bg="rgba(24, 12, 36, 0.92)"></Navbar>

    <section class="article-section">
      <div class="article-shell">
        <div class="article-card">
          <NuxtLink :to="localePath('/reflexiones')" class="article-back">
            ← {{ $t('nav.reflections') }}
          </NuxtLink>
          <header class="article-header">
            <p class="article-kicker">{{ $t('nav.reflections') }}</p>
            <h1 class="article-title font-display">{{ article?.title || '' }}</h1>
          </header>
          <div class="article-body">
            <template v-for="(section, idx) in articleSections" :key="`section-${idx}`">
              <h2 v-if="section.title" class="article-heading font-display">{{ section.title }}</h2>
              <p
                v-for="(paragraph, pIdx) in section.paragraphs"
                :key="`paragraph-${idx}-${pIdx}`"
                class="article-paragraph"
              >
                {{ paragraph }}
              </p>
            </template>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import Navbar from '~/components/Navbar.vue'
import { useContentData } from '~/composables/useContentData'
import { usePageSeo } from '~/composables/usePageSeo'

const { locale, t } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const { contentData } = useContentData(locale)

const articles = computed(() => contentData.value.reflectionArticles || [])
const cards = computed(() => contentData.value.reflections?.cards || [])

const articleId = computed(() => {
  const raw = route.query.id
  return typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
})

const article = computed(() => {
  if (!articleId.value) return articles.value[0]
  return articles.value.find((item) => item.id === articleId.value) || articles.value[0]
})

const articleSections = computed(() => {
  const sections = article.value?.sections || []
  if (sections.length) return sections
  return []
})

const articleCard = computed(() => {
  const id = articleId.value
  if (!id) return cards.value[0]
  return cards.value.find((item) => item.id === id) || cards.value[0]
})

const articleDescription = computed(() => {
  const excerpt = article.value?.excerpt || articleCard.value?.description || ''
  if (excerpt) return excerpt
  const firstParagraph = articleSections.value[0]?.paragraphs?.[0] || ''
  return firstParagraph || t('seo.reflection.description')
})

const articleTitle = computed(() =>
  article.value?.title
    ? `${article.value.title} | ${t('seo.reflection.titleSuffix')}`
    : t('seo.reflection.title')
)

const seo = usePageSeo({
  title: articleTitle,
  description: articleDescription,
  keywords: () => t('seo.reflection.keywords'),
  ogImage: () => articleCard.value?.image || t('seo.reflection.ogImage'),
  noindex: true
})

const articleSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.value?.title || t('seo.reflection.title'),
  description: articleDescription.value,
  image: seo.ogImageUrl.value,
  mainEntityOfPage: seo.canonicalUrl.value,
  inLanguage: seo.pageLanguage.value,
  author: {
    '@type': 'Person',
    name: t('seo.person.name')
  },
  publisher: {
    '@type': 'Organization',
    name: t('seo.organization.name'),
    url: seo.siteUrl.value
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
      name: article.value?.title || t('nav.reflections'),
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
      key: 'ld-json-reflection-article',
      type: 'application/ld+json',
      children: jsonLd
    }
  ]
})

</script>
