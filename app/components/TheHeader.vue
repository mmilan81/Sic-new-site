<template>
  <header class="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div class="text-2xl font-black text-brand-900 tracking-tighter">SIC<span class="text-brand-500">Tecnologie</span></div>
      <nav class="hidden md:flex gap-8 text-sm font-semibold text-gray-700">
        <NuxtLink to="/azienda" class="hover:text-brand-600 transition-colors" active-class="text-brand-600">Azienda</NuxtLink>
        <NuxtLink to="/smart-home" class="hover:text-brand-600 transition-colors" active-class="text-brand-600">Smart Home</NuxtLink>
        <NuxtLink to="/building-automation" class="hover:text-brand-600 transition-colors" active-class="text-brand-600">Building Automation</NuxtLink>
        <NuxtLink to="/industriale" class="hover:text-brand-600 transition-colors" active-class="text-brand-600">Industriale</NuxtLink>
        <NuxtLink to="/certificazioni" class="hover:text-brand-600 transition-colors" active-class="text-brand-600">Certificazioni</NuxtLink>
        <NuxtLink to="/contatti" class="hover:text-brand-600 transition-colors" active-class="text-brand-600">Contatti</NuxtLink>
      </nav>
      <button class="md:hidden text-gray-900">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
      </button>
    </div>
  </header>
</template>
