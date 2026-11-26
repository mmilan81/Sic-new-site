<template>
  <div class="bg-slate-50 min-h-screen">
    <TheHeader />
    
    <main>
      <HeroVideo 
        title="Tecnologia per vivere, soluzioni per crescere."
        subtitle="Sistemi elettrici integrati, Domotica avanzata e standard KNX per residenziale e industriale."
        cta-text="Scopri le nostre soluzioni"
        video-url="https://www.w3schools.com/html/mov_bbb.mp4" 
      />

      <TrustBar />

      <ServicesGrid />
      
      <section class="py-24 bg-brand-900 text-white text-center">
        <h2 class="text-4xl font-bold mb-6 tracking-tight">Pronto a rinnovare il tuo impianto?</h2>
        <p class="text-lg text-brand-200 mb-8 max-w-2xl mx-auto">
          Dai sistemi di automazione KNX agli impianti industriali, i nostri ingegneri sono a tua disposizione.
        </p>
        <button class="bg-white text-brand-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
          Richiedi una consulenza
        </button>
      </section>
    </main>

    <TheFooter />
  </div>
</template>

<script setup>
</script>
