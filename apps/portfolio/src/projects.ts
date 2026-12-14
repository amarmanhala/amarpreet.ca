import kinAppIcon from './assets/kinapp-icon.png'
import notesIcon from './assets/pumpkin-project-icon.webp'
import axiaPreview from './assets/axia-project-preview.webp'

export type CaseStudyScreen = { src: string; alt: string; size?: { width: number; height: number } }

export type Project = {
  name: string
  type: string
  workTitle: string
  path: `/work/${string}`
  icon: string
  cardTone?: 'pumpkin' | 'axia'
  cardBanner?: { alt: string; width: number; height: number }
  caseStudy: {
    title: string
    summary: string
    metaTitle: string
    metaDescription: string
    articleFile: string
    downloadLink?: { label: string; href: string }
    sectionScreens?: Partial<Record<string, CaseStudyScreen[]>>
    figmaEmbed?: { sectionId: string; src: string; title: string }
  }
}

export const projects: readonly Project[] = [
  {
    name: 'KinApp',
    type: 'iOS App',
    workTitle: 'Hometown Reminders',
    path: '/work/kinapp/',
    icon: kinAppIcon,
    caseStudy: {
      title: 'A clock for the city you call home',
      summary: 'Designing and building KinApp, an iPhone clock and reminder app for people whose lives span time zones.',
      metaTitle: 'iOS Design & SwiftUI Case Study',
      metaDescription: 'How Amarpreet Singh designed and built KinApp, a native SwiftUI iPhone app for world clocks, time-zone reminders, widgets, and urgent alarms.',
      articleFile: 'kinapp.md',
      downloadLink: { label: 'Download Kinapp', href: 'https://kinapp.amarpreet.ca/' },
      sectionScreens: {
        screens: [
          { src: '/case-studies/kinapp/screen-2145.webp', alt: 'KinApp launch screen' },
          { src: '/case-studies/kinapp/screen-2146.webp', alt: 'Onboarding introduces the hometown clock' },
          { src: '/case-studies/kinapp/screen-2147.webp', alt: 'Onboarding introduces reminders' },
          { src: '/case-studies/kinapp/screen-2148.webp', alt: 'Choose a home city or country' },
          { src: '/case-studies/kinapp/screen-2149.webp', alt: 'City picker with Amritsar selected' },
          { src: '/case-studies/kinapp/screen-2150.webp', alt: 'Amritsar hometown clock before sunrise' },
          { src: '/case-studies/kinapp/screen-2151.webp', alt: 'Create a new reminder' },
          { src: '/case-studies/kinapp/screen-2152.webp', alt: 'Schedule an urgent reminder in Amritsar time' },
          { src: '/case-studies/kinapp/screen-2153.webp', alt: 'Hometown clock with an upcoming reminder' },
          { src: '/case-studies/kinapp/screen-2154.webp', alt: 'Settings for hometown and language' },
          { src: '/case-studies/kinapp/screen-2155.webp', alt: 'Swipe to delete a reminder' },
          { src: '/case-studies/kinapp/screen-2156.webp', alt: 'An urgent KinApp alarm' },
          { src: '/case-studies/kinapp/screen-2157.webp', alt: 'A completed reminder' },
        ],
        'design-engineering': [
          { src: '/case-studies/kinapp/hometown-clock-widget.webp', alt: 'KinApp widget showing Amritsar and local time side by side' },
          { src: '/case-studies/kinapp/app-icon-quick-action.webp', alt: 'Add Reminder appears when you press and hold the KinApp icon' },
          { src: '/case-studies/kinapp/control-center.webp', alt: 'The plus button in Control Center starts a new KinApp reminder' },
          { src: '/case-studies/kinapp/lock-screen-alarm.webp', alt: 'An urgent KinApp reminder rings as an alarm on the Lock Screen' },
        ],
      },
    },
  },
  {
    name: 'Notes',
    type: 'Web App',
    workTitle: 'One File',
    path: '/work/notes/',
    icon: notesIcon,
    cardTone: 'pumpkin',
    caseStudy: {
      title: 'Notes',
      summary: 'Designing and building a browser-based writing app that gives ideas, reminders, and rough thoughts one place to land.',
      metaTitle: 'Web App Design & Engineering Case Study',
      metaDescription: 'How Amarpreet Singh designed and built Notes, a browser-based editor with autosave, search, export, and optional AI refinement.',
      articleFile: 'notes.md',
      downloadLink: { label: 'Open Notes', href: 'https://notes.ideatinglabs.com' },
      sectionScreens: {
        screens: [
          { src: '/case-studies/notes/landing.webp', alt: 'Notes landing page with the “Get started” button', size: { width: 1920, height: 934 } },
          { src: '/case-studies/notes/editor-light.webp', alt: 'Notes editor in light mode with the on-device save status', size: { width: 1920, height: 932 } },
          { src: '/case-studies/notes/editor-dark.webp', alt: 'Notes editor in dark mode', size: { width: 1920, height: 936 } },
        ],
      },
    },
  },
  {
    name: 'AXIA',
    type: 'Web App',
    workTitle: 'AXIA',
    path: '/work/axia/',
    icon: axiaPreview,
    cardTone: 'axia',
    cardBanner: { alt: 'Three overlapping AXIA cards in black, green, and silver', width: 840, height: 377 },
    caseStudy: {
      title: 'Designing a card experience people can try',
      summary: 'AXIA is an interactive fintech concept that takes visitors from exploring a card’s benefits to comparing plans and trying a sample application.',
      metaTitle: 'Web Design & Frontend Case Study',
      metaDescription: 'How Amarpreet Singh designed and built AXIA, an interactive fintech concept with a responsive website, design system, and sample card application.',
      articleFile: 'axia.md',
      downloadLink: { label: 'Open AXIA', href: 'https://axia.amarpreet.ca/' },
      figmaEmbed: {
        sectionId: 'figma-walkthrough',
        title: 'AXIA design system and homepage walkthrough in Figma',
        src: 'https://embed.figma.com/design/ADZm1ZUbGWS1tkjrhVwfwb/AXIA-Design-System--Copy-?node-id=2009-2&embed-host=share',
      },
    },
  },
]
