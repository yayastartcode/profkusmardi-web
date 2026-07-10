<script>
  let { hero } = $props()
  let titleParts = $derived(String(hero?.hero_title || '').split('\n'))
  let subtitle = $derived(String(hero?.hero_subtitle || '').split('\n'))
  let initial = $derived((hero?.hero_highlight || hero?.site_title || 'K').trim().charAt(0) || 'K')
</script>

<section class="relative min-h-[85vh] flex items-center overflow-hidden bg-primary-950">
  <!-- Background pattern -->
  <div class="absolute inset-0 opacity-10">
    <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0); background-size: 40px 40px;"></div>
  </div>
  <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-800/20 to-transparent"></div>

  <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
    <div class="grid md:grid-cols-3 gap-10 items-center">
      <!-- Text -->
      <div class="md:col-span-2">
        <div class="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-400/30 rounded-full px-4 py-1.5 mb-6">
          <span class="w-2 h-2 bg-gold-400 rounded-full"></span>
          <span class="text-gold-300 text-xs font-medium tracking-wide uppercase">{hero?.hero_badge_text}</span>
        </div>

        <h1 class="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
          {#each titleParts as part, i}
            {#if hero?.hero_highlight && part.includes(hero.hero_highlight)}
              {part.split(hero.hero_highlight)[0]}<span class="text-gold-300">{hero.hero_highlight}</span>{part.split(hero.hero_highlight).slice(1).join(hero.hero_highlight)}
            {:else}
              {part}
            {/if}
            {#if i < titleParts.length - 1}<br/>{/if}
          {/each}
        </h1>

        <p class="text-primary-200 text-lg md:text-xl max-w-xl leading-relaxed mb-8">
          {#each subtitle as line, i}
            {line}{#if i < subtitle.length - 1}<br/>{/if}
          {/each}
        </p>

        <div class="flex flex-wrap gap-3">
          <a href={hero?.hero_cta_primary_href || '#penelitian'} class="bg-white text-primary-900 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-primary-50 transition-all">
            {hero?.hero_cta_primary_label || 'Penelitian'}
          </a>
          <a href={hero?.hero_cta_secondary_href || '#kontak'} class="border border-white/30 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-all">
            {hero?.hero_cta_secondary_label || 'Hubungi Saya'}
          </a>
        </div>
      </div>

      <!-- Photo -->
      <div class="hidden md:flex justify-center">
        <div class="w-64 h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-primary-700 to-primary-900 border-4 border-gold-400/30 flex items-center justify-center shadow-2xl overflow-hidden">
          {#if hero?.hero_photo_url}
            <img src={hero.hero_photo_url} alt={hero?.site_title || 'Prof. Kusmardi'} class="w-full h-full object-cover" />
          {:else}
            <span class="text-6xl text-white/80 font-[family-name:var(--font-heading)] font-bold">{initial}</span>
          {/if}
        </div>
      </div>
    </div>
  </div>

  <!-- Bottom fade -->
  <div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
</section>
