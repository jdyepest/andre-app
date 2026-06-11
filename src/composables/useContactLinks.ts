import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export const useContactLinks = () => {
  const { t } = useI18n()

  const contactLinks = computed(() => [
    {
      href: 'https://m.facebook.com/101364628375459?wtsid=rdr_0dPxI4AJkH3KylJhn',
      icon: '/assets/facebook.svg',
      alt: t('alts.socialFacebook')
    },
    {
      href: 'https://www.instagram.com/andrecreation_/',
      icon: '/assets/instagram.svg',
      alt: t('alts.socialInstagram')
    },
    {
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=crear.emotion.1998@gmail.com',
      icon: '/assets/mail.svg',
      alt: t('alts.socialEmail'),
      target: '_self'
    },
    {
      href: 'https://wa.me/+573187392384',
      icon: '/assets/whatsapp.svg',
      alt: t('alts.socialWhatsApp')
    }
  ])

  const sameAsLinks = computed(() => contactLinks.value.map((link) => link.href))

  return {
    contactLinks,
    sameAsLinks
  }
}
