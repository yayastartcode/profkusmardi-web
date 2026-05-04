<section id="penelitian" class="py-20 md:py-28 bg-white">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Section label -->
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-[2px] bg-gold-500"></div>
      <span class="text-gold-600 text-sm font-semibold uppercase tracking-widest">Penelitian</span>
    </div>

    <h2 class="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-slate-900 mb-4">
      Bidang Penelitian
    </h2>
    <p class="text-slate-500 max-w-2xl mb-12">
      Fokus riset dalam patologi anatomi, pengembangan obat, dan penelitian kanker di Indonesia.
    </p>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Research Areas -->
      <div class="space-y-5">
        {#each [
          {
            title: 'Patologi Anatomi & Histopatologi',
            desc: 'Penelitian diagnostik jaringan dan sel untuk identifikasi penyakit, termasuk pengembangan metode pewarnaan dan analisis morfologi.',
            tags: ['Histopatologi', 'Diagnostik', 'Morfologi']
          },
          {
            title: 'Penelitian Kanker',
            desc: 'Studi mekanisme karsinogenesis, biomarker kanker, dan pengembangan model hewan coba untuk penelitian kanker kolorektal.',
            tags: ['Karsinogenesis', 'Biomarker', 'Kolorektal']
          },
          {
            title: 'Pengembangan Obat Herbal',
            desc: 'Riset potensi tanaman obat Indonesia sebagai agen kemopreventif dan terapi komplementer berbasis bukti ilmiah.',
            tags: ['Herbal', 'Kemopreventif', 'Fitofarmaka']
          },
          {
            title: 'Patobiologi Molekuler',
            desc: 'Investigasi mekanisme molekuler penyakit pada level seluler dan genetik untuk pemahaman patogenesis yang lebih mendalam.',
            tags: ['Molekuler', 'Genetik', 'Patogenesis']
          },
        ] as area}
          <div class="border border-slate-200 rounded-xl p-5 hover:border-primary-200 transition-colors">
            <h3 class="font-semibold text-slate-900 mb-2">{area.title}</h3>
            <p class="text-slate-500 text-sm leading-relaxed mb-3">{area.desc}</p>
            <div class="flex flex-wrap gap-2">
              {#each area.tags as tag}
                <span class="bg-primary-50 text-primary-700 text-xs px-2.5 py-1 rounded-md font-medium">{tag}</span>
              {/each}
            </div>
          </div>
        {/each}
      </div>

      <!-- Stats & Highlights -->
      <div class="space-y-6">
        <!-- Stats cards -->
        <div class="grid grid-cols-2 gap-4">
          {#each [
            { value: '30+', label: 'Tahun Riset', icon: '📅' },
            { value: '100+', label: 'Publikasi', icon: '📄' },
            { value: '50+', label: 'Mahasiswa Bimbingan', icon: '👨‍🎓' },
            { value: '20+', label: 'Hibah Penelitian', icon: '🏆' },
          ] as stat}
            <div class="bg-slate-50 rounded-xl p-5 text-center border border-slate-100">
              <span class="text-2xl mb-2 block">{stat.icon}</span>
              <p class="font-[family-name:var(--font-heading)] text-2xl font-bold text-primary-800">{stat.value}</p>
              <p class="text-slate-500 text-xs mt-1">{stat.label}</p>
            </div>
          {/each}
        </div>

        <!-- Research highlight -->
        <div class="bg-gradient-to-br from-primary-900 to-primary-950 rounded-xl p-6 text-white">
          <h3 class="font-[family-name:var(--font-heading)] text-xl font-semibold mb-3">Fokus Utama</h3>
          <p class="text-primary-200 text-sm leading-relaxed mb-4">
            Penelitian utama berfokus pada pengembangan model kanker kolorektal pada hewan coba 
            dan eksplorasi potensi tanaman obat Indonesia sebagai agen kemopreventif.
          </p>
          <div class="flex items-center gap-2 text-gold-300 text-sm">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
            <span>Human Cancer Research Center, IMERI</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
