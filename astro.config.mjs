// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

import { locales, defaultLocale } from "./locales.js";

import sitemap from "@astrojs/sitemap";
import purgecss from "astro-purgecss";

import criticalCss from 'astro-critical-css';

// https://astro.build/config
export default defineConfig({
  site: "https://www.legalweave.com/",
  // site: "http://localhost:4321",

  i18n: {
    locales: locales.map(({ code }) => code),
    defaultLocale,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap({
    filter: (page) =>
      !page.includes('/pricing-2') &&
      !page.includes('/homepage-2') &&
      !page.includes('/ms-word-plugin'),
  }), purgecss({
    safelist: [
      /bp-.*/,
      // Core navigation classes
      'navbar',
      'nav-link',
      'dropdown',
      'modal',

      // Button classes - comprehensive coverage
      'btn',
      'btn-primary',
      'btn-secondary',
      'btn-dark',
      'btn-light',
      'btn-outline-primary',
      'btn-outline-secondary',
      'btn-outline-dark',
      'btn-outline-light',
      'btn-outline-gray-100',
      'btn-text',

      // Button sizes
      'btn-sm',
      'btn-md',
      'btn-lg',
      'btn-xl',

      // Modal classes - critical for ContactModal
      'uc-modal',
      'uc-modal-dialog',
      'uc-modal-close-default',
      'uc-modal-close',

      // Accordion
      'uc-accordion',
      // Form classes - essential for forms
      'form-control',
      'form-group',
      'form-label',
      'form-check',
      'form-check-input',
      'form-check-label',

      // Display utility classes - used by JavaScript
      'd-none',
      'd-block',
      'd-inline',
      'd-inline-block',
      'd-inline-flex',
      'd-flex',
      'd-grid',
      'd-table',
      'd-table-row',
      'd-table-cell',

      // Essential utility patterns only
      /^d-[a-z]+-/,  // responsive display classes (d-sm-, d-md-, etc.)
      'text-center', 'text-left', 'text-right', // specific text alignments
      'text-white', 'text-dark', 'text-muted', // essential text colors
      'bg-primary', 'bg-secondary', 'bg-dark', 'bg-light', // essential backgrounds
      /^m[tb]-[0-5]$/, // only top/bottom margins 0-5
      /^p[xy]-[0-5]$/, // only horizontal/vertical padding 0-5

      // Icon classes
      /^uni-/,
      /^unicons/,
      /^icon-/,
      'icon-spin',

      // Grid system
      /^col-/,
      /^row/,
      'container',
      'container-fluid',

      // Flexbox utilities
      /^justify-/,
      /^align-/,
      /^flex-/,
      'vstack',
      'hstack',
      'cstack',

      // Animation classes
      /^aos/,
      'transition-all',
      'transition-transform',
      /^duration-/,
      /^hover:/,
      'hover:rotate-90',

      // Language switcher
      'lang-switcher',

      // Dynamic classes that might be added via JS
      'active',
      'show',
      'open',
      'visible',
      'disabled',

      // Panel and layout classes
      'panel',
      'gap-1',
      'gap-2',
      'gap-3',
      'gap-4',
      /^gap-/,

      // Responsive breakpoint classes
      /^sm:/,
      /^md:/,
      /^lg:/,
      /^xl:/,
      /^2xl:/,

      // Position classes
      'relative',
      'absolute',
      'fixed',
      'sticky',
      'static',
      /^top-/,
      /^bottom-/,
      /^left-/,
      /^right-/,
      /^start-/,
      /^end-/,

      // Overflow classes
      'overflow-hidden',
      'overflow-x-hidden',
      'overflow-y-hidden',
      'overflow-auto',
      'overflow-scroll',

      // Opacity and other effects
      /^opacity-/,
      'shadow-xs',
      'shadow-sm',
      'shadow',
      'shadow-lg',
      'shadow-xl',

      // Rounded corners
      'rounded',
      'rounded-sm',
      'rounded-lg',
      'rounded-xl',
      'rounded-2xl',
      'rounded-3xl',
      'rounded-full',
      'rounded-none',
      'rounded-default',
      /^rounded-/,

      // Font and text classes
      /^fs-/,
      /^font-/,
      'text-none',
      'text-center',
      'text-left',
      'text-right',
      'text-white',
      'text-dark',

      // LTR/RTL classes
      /^ltr:/,
      /^rtl:/,
      'rtl:text-end',
      'rtl:start-0',
      'rtl:end-auto',

      // Dark mode classes
      /^dark:/,

      // Button loading states
      'button-text',
      'button-loader',
      'unicon-loading-rotate'
    ],
    content: [
      './src/**/*.{astro,html,js,ts,jsx,tsx}',
      './public/**/*.html'
    ]
  }), criticalCss()],
  vite: {
    resolve: {
      alias: [
        {
          find: /^@(utils|layouts|components|translations)\/(.*)$/,
          replacement: fileURLToPath(new URL("./src/$1/$2", import.meta.url)),
        },
      ],
    },
  },
});