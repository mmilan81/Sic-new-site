/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,vue,ts}",
    "./nuxt.config.{js,ts}"
  ],
  theme: {
    extend: {
      fontFamily: {
        // Applichiamo il nuovo font a tutto il sito
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        // Sovrascriviamo la palette base per un look "SIC Tecnologie" unificato
        blue: {
          50: '#f0f6ff',
          100: '#e0ecff',
          200: '#bdddff',
          300: '#85c6ff',
          400: '#47a6ff',
          500: '#1b80ff',
          600: '#005be6', // Blu elettrico per CTA e accenti
          700: '#0047cc',
          800: '#003db3',
          900: '#0a1930', // Blu Corporate profondo per sfondi e footer
          950: '#071122',
        },
        gray: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a', // Testi principali (più morbido del nero puro)
          950: '#020617',
        },
        brand: {
          50: '#f4f9f0',
          100: '#e5f2d9',
          200: '#cde4b6',
          300: '#aed28c',
          400: '#88c354', // Il tuo verde esatto (rgba 136, 195, 84, 1)
          500: '#76b341', // Leggermente più intenso per i bottoni
          600: '#5a8f30', // Ottimo per i testi su sfondo chiaro
          700: '#466f27',
          800: '#3a5923',
          900: '#314a20',
          950: '#18270f',
        }
      },
      boxShadow: {
        'soft': '0 20px 40px -15px rgba(0,0,0,0.05)', // Ombre più diffuse e moderne per le card
      }
    },
  },
  plugins: [],
}