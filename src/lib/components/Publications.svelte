<script>
  let showAll = $state(false)

  const publications = [
    {
      title: 'Chemopreventive effect of Phaleria macrocarpa fruit extract on colorectal carcinogenesis',
      journal: 'Asian Pacific Journal of Cancer Prevention',
      year: '2023',
      type: 'Journal',
    },
    {
      title: 'Histopathological analysis of AOM/DSS-induced colorectal carcinogenesis model in mice',
      journal: 'Medical Journal of Indonesia',
      year: '2023',
      type: 'Journal',
    },
    {
      title: 'Anti-inflammatory activity of Indonesian herbal medicine on colitis-associated colorectal cancer',
      journal: 'Pharmacognosy Journal',
      year: '2022',
      type: 'Journal',
    },
    {
      title: 'Expression of Ki-67 and COX-2 in colorectal adenocarcinoma: a clinicopathological study',
      journal: 'Indonesian Journal of Pathology',
      year: '2022',
      type: 'Journal',
    },
    {
      title: 'Molecular mechanism of curcumin in colorectal cancer prevention: a systematic review',
      journal: 'Systematic Reviews in Pharmacy',
      year: '2021',
      type: 'Review',
    },
    {
      title: 'Immunohistochemical study of p53 and BCL-2 in colorectal carcinoma tissue',
      journal: 'Journal of Physics: Conference Series',
      year: '2021',
      type: 'Conference',
    },
    {
      title: 'Protective effect of mahkota dewa on colon epithelial dysplasia in mice model',
      journal: 'Advanced Science Letters',
      year: '2020',
      type: 'Journal',
    },
    {
      title: 'Apoptosis induction by ethanolic extract of Annona muricata leaves on colorectal cancer cells',
      journal: 'Pharmacognosy Magazine',
      year: '2020',
      type: 'Journal',
    },
  ]

  let visiblePubs = $derived(showAll ? publications : publications.slice(0, 5))
</script>

<section id="publikasi" class="py-20 md:py-28 bg-slate-50">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Section label -->
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-[2px] bg-gold-500"></div>
      <span class="text-gold-600 text-sm font-semibold uppercase tracking-widest">Publikasi</span>
    </div>

    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
      <div>
        <h2 class="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Publikasi Terpilih
        </h2>
        <p class="text-slate-500 max-w-2xl">
          Beberapa publikasi ilmiah di jurnal internasional dan nasional terakreditasi.
          Daftar lengkap tersedia di Scopus, Google Scholar, dan SINTA.
        </p>
      </div>
      <div class="flex gap-3 flex-shrink-0">
        <a href="https://scholar.google.com/" target="_blank" class="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-xs font-medium hover:border-primary-300 hover:text-primary-700 transition-colors">
          Google Scholar ↗
        </a>
        <a href="https://www.scopus.com/" target="_blank" class="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-xs font-medium hover:border-primary-300 hover:text-primary-700 transition-colors">
          Scopus ↗
        </a>
        <a href="https://sinta.kemdikbud.go.id/" target="_blank" class="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-xs font-medium hover:border-primary-300 hover:text-primary-700 transition-colors">
          SINTA ↗
        </a>
      </div>
    </div>

    <!-- Publication list -->
    <div class="space-y-3">
      {#each visiblePubs as pub, i}
        <div class="bg-white rounded-xl p-5 border border-slate-200 hover:border-primary-200 transition-all group flex gap-4 items-start">
          <span class="text-slate-300 font-[family-name:var(--font-heading)] text-lg font-bold mt-0.5 w-8 flex-shrink-0">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div class="flex-1 min-w-0">
            <h3 class="font-medium text-slate-900 text-sm leading-snug group-hover:text-primary-700 transition-colors">
              {pub.title}
            </h3>
            <div class="flex flex-wrap items-center gap-2 mt-2">
              <span class="text-slate-500 text-xs italic">{pub.journal}</span>
              <span class="text-slate-300">·</span>
              <span class="text-slate-400 text-xs">{pub.year}</span>
              <span class="bg-primary-50 text-primary-600 text-[10px] px-2 py-0.5 rounded font-medium">{pub.type}</span>
            </div>
          </div>
        </div>
      {/each}
    </div>

    {#if publications.length > 5}
      <div class="text-center mt-8">
        <button 
          onclick={() => showAll = !showAll}
          class="text-primary-600 hover:text-primary-800 text-sm font-medium transition-colors cursor-pointer"
        >
          {showAll ? 'Tampilkan lebih sedikit ↑' : `Lihat semua ${publications.length} publikasi ↓`}
        </button>
      </div>
    {/if}
  </div>
</section>
