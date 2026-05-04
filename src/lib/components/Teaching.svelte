<section id="pengajaran" class="py-20 md:py-28 bg-white">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Section label -->
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-[2px] bg-gold-500"></div>
      <span class="text-gold-600 text-sm font-semibold uppercase tracking-widest">Pengajaran</span>
    </div>

    <h2 class="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-slate-900 mb-4">
      Pengajaran & Bimbingan
    </h2>
    <p class="text-slate-500 max-w-2xl mb-12">
      Mata kuliah yang diampu dan kegiatan bimbingan mahasiswa di berbagai jenjang pendidikan.
    </p>

    <div class="grid md:grid-cols-2 gap-10">
      <!-- Courses -->
      <div>
        <h3 class="font-semibold text-slate-900 mb-5 flex items-center gap-2">
          <span class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-sm">📚</span>
          Mata Kuliah
        </h3>
        <div class="space-y-3">
          {#each [
            { name: 'Patologi Anatomi', level: 'S1 Kedokteran', semester: 'Ganjil & Genap' },
            { name: 'Histopatologi Khusus', level: 'S2 Biomedik', semester: 'Ganjil' },
            { name: 'Patobiologi Molekuler', level: 'S3 Biomedik', semester: 'Genap' },
            { name: 'Metodologi Penelitian Biomedik', level: 'S2 & S3', semester: 'Ganjil' },
            { name: 'Onkopatologi', level: 'Sp. Patologi Anatomi', semester: 'Genap' },
          ] as course}
            <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div class="flex-1">
                <p class="font-medium text-slate-900 text-sm">{course.name}</p>
                <p class="text-slate-500 text-xs mt-0.5">{course.level}</p>
              </div>
              <span class="text-xs text-primary-600 bg-primary-50 px-2.5 py-1 rounded-md font-medium flex-shrink-0">
                {course.semester}
              </span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Supervision -->
      <div>
        <h3 class="font-semibold text-slate-900 mb-5 flex items-center gap-2">
          <span class="w-8 h-8 bg-gold-100 rounded-lg flex items-center justify-center text-sm">🎓</span>
          Bimbingan Mahasiswa
        </h3>
        <div class="space-y-3">
          {#each [
            { level: 'Doktor (S3)', count: '10+', desc: 'Promotor & Ko-Promotor disertasi program Ilmu Biomedik' },
            { level: 'Magister (S2)', count: '20+', desc: 'Pembimbing tesis program Ilmu Biomedik & Patologi' },
            { level: 'Spesialis', count: '15+', desc: 'Pembimbing PPDS Patologi Anatomi' },
            { level: 'Sarjana (S1)', count: '30+', desc: 'Pembimbing skripsi mahasiswa kedokteran' },
          ] as item}
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div class="flex items-center justify-between mb-1.5">
                <p class="font-medium text-slate-900 text-sm">{item.level}</p>
                <span class="text-primary-700 font-bold text-sm font-[family-name:var(--font-heading)]">{item.count}</span>
              </div>
              <p class="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          {/each}
        </div>

        <!-- Quote -->
        <div class="mt-6 p-5 bg-primary-950 rounded-xl text-white">
          <svg class="w-6 h-6 text-gold-400 mb-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <p class="text-primary-200 text-sm italic leading-relaxed">
            "Selalu menuntut ilmu sampai jauh tanpa memandang usia, sampai nafas telah Allah hentikan."
          </p>
          <p class="text-gold-400 text-xs mt-3 font-medium">— Prof. Kusmardi</p>
        </div>
      </div>
    </div>
  </div>
</section>
