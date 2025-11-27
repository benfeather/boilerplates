// Nuxt configuration file
// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-11-01',

  css: ['./app/assets/styles/main.css'],

  devtools: {
    enabled: true,
  },

  modules: [
    '@nuxt/fonts',
    '@nuxt/hints',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxtjs/html-validator',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
  ],

  site: {
    trailingSlash: true,
  },

  vite: {
    plugins: [tailwindcss()],
  },

  // Module configuration
  // ----------------------------------------

  i18n: {
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
    defaultLocale: 'en-nz',
    locales: [
      {
        code: 'en-nz',
        file: 'en-NZ.json',
        name: 'English (New Zealand)',
      },
      {
        code: 'en-au',
        file: 'en-AU.json',
        name: 'English (Australia)',
      },
    ],
    rootRedirect: 'en-nz',
    strategy: 'prefix',
    trailingSlash: true,
  },
})
