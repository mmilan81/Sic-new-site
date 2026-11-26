<template>
  <footer class="bg-gray-950 text-gray-400 pt-16 pb-8 border-t border-gray-900">
    <div class="max-w-7xl mx-auto px-6">
      
      <!-- Sezione Principale a Colonne -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        <!-- Colonna 1: blue e Info -->
        <div class="lg:col-span-1">
          <NuxtLink to="/" class="inline-block mb-6">
            <!-- Ricordati di avere logo-white.png in app/public/ -->
            <img src="/logo-white.png" alt="SIC Tecnologie" class="h-10 w-auto opacity-90 hover:opacity-100 transition-opacity" />
          </NuxtLink>
          <p class="text-sm leading-relaxed mb-6">
            Partner tecnologico per il tuo futuro. Progettiamo e realizziamo impianti elettrici, sistemi domotici e soluzioni di automazione industriale all'avanguardia.
          </p>
          <!-- Icone Social (Opzionali) -->
          <div class="flex gap-4">
            <a href="#" class="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

        <!-- Colonna 2: Navigazione -->
        <div>
          <h4 class="text-white font-bold mb-6 uppercase tracking-wider text-sm">Navigazione</h4>
          <ul class="space-y-3">
            <li><NuxtLink to="/azienda" class="hover:text-brand-500 transition-colors text-sm">Chi Siamo</NuxtLink></li>
            <li><NuxtLink to="/smart-home" class="hover:text-brand-500 transition-colors text-sm">Smart Home</NuxtLink></li>
            <li><NuxtLink to="/building-automation" class="hover:text-brand-500 transition-colors text-sm">Building Automation</NuxtLink></li>
            <li><NuxtLink to="/industriale" class="hover:text-brand-500 transition-colors text-sm">Settore Industriale</NuxtLink></li>
            <li><NuxtLink to="/contatti" class="hover:text-brand-500 transition-colors text-sm">Contatti e Preventivi</NuxtLink></li>
          </ul>
        </div>

        <!-- Colonna 3: Contatti -->
        <div>
          <h4 class="text-white font-bold mb-6 uppercase tracking-wider text-sm">Sede e Contatti</h4>
          <ul class="space-y-4 text-sm">
            <li class="flex items-start">
              <svg class="w-5 h-5 text-gray-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <span>Via Ferrari, 50<br/>36100 Vicenza (VI)</span>
            </li>
            <li class="flex items-center">
              <svg class="w-5 h-5 text-gray-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              <span>0444.530002</span>
            </li>
            <li class="flex items-center">
              <svg class="w-5 h-5 text-gray-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              <a href="mailto:info@sictecnologie.it" class="hover:text-brand-500 transition-colors">info@sictecnologie.it</a>
            </li>
          </ul>
        </div>

        <!-- Colonna 4: Qualità -->
        <div>
          <h4 class="text-white font-bold mb-6 uppercase tracking-wider text-sm">Qualità Certificata</h4>
          <p class="text-sm mb-4">Garantiamo i più alti standard operativi nel settore dell'impiantistica.</p>
          <div class="flex flex-wrap gap-3">
            <span class="px-3 py-1 bg-gray-900 border border-gray-800 rounded text-xs font-bold tracking-wide">ISO 9001:2015</span>
            <span class="px-3 py-1 bg-gray-900 border border-gray-800 rounded text-xs font-bold tracking-wide">SOA</span>
            <span class="px-3 py-1 bg-gray-900 border border-gray-800 rounded text-xs font-bold tracking-wide">IQNET</span>
            <span class="px-3 py-1 bg-gray-900 border border-gray-800 rounded text-xs font-bold tracking-wide">IMQ</span>
            <span class="px-3 py-1 bg-gray-900 border border-gray-800 rounded text-xs font-bold tracking-wide">TÜV</span>
          </div>
        </div>

      </div>

      <!-- Barra Inferiore Legale -->
      <div class="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <div class="text-gray-500">
          &copy; {{ new Date().getFullYear() }} SIC Tecnologie Srl. Tutti i diritti riservati. <br class="md:hidden" />
          <span class="hidden md:inline"> | </span> 
          P.IVA: [Inserire P.IVA] - Cap. Soc. € 50.000,00 I.V.
        </div>
       <!-- Barra Inferiore Legale (estratto) -->
        <div class="flex gap-6">
          <NuxtLink to="/privacy-policy" class="hover:text-white transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/cookie-policy" class="hover:text-white transition-colors">Cookie Policy</NuxtLink>
        </div>
      </div>

    </div>
  </footer>
</template>