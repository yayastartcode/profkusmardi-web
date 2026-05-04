<section id="afiliasi" class="py-20 md:py-28 bg-slate-50">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Section label -->
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-[2px] bg-gold-500"></div>
      <span class="text-gold-600 text-sm font-semibold uppercase tracking-widest">Afiliasi</span>
    </div>

    <h2 class="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-slate-900 mb-4">
      Afiliasi & Jabatan
    </h2>
    <p class="text-slate-500 max-w-2xl mb-12">
      Posisi akademik dan keanggotaan di Fakultas Kedokteran Universitas Indonesia.
    </p>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {#each [
        {
          num: '01',
          title: 'Department of Pathology Anatomic',
          desc: 'Departemen Patologi Anatomi, Fakultas Kedokteran Universitas Indonesia',
          icon: '🔬'
        },
        {
          num: '02',
          title: 'Drug Development Research Center',
          desc: 'Indonesia Medical Education and Research Institute (IMERI)',
          icon: '💊'
        },
        {
          num: '03',
          title: 'Human Cancer Research Center',
          desc: 'IMERI, Fakultas Kedokteran Universitas Indonesia',
          icon: '🧬'
        },
        {
          num: '04',
          title: 'Doctoral Program in Biomedical Sciences',
          desc: 'Program Doktoral Ilmu Biomedik, FKUI',
          icon: '🎓'
        },
        {
          num: '05',
          title: 'Pathobiology Research Group',
          desc: 'Kelompok Riset Patobiologi, FKUI',
          icon: '🧪'
        },
        {
          num: '06',
          title: 'Faculty of Medicine',
          desc: 'Universitas Indonesia, Salemba — Jakarta',
          icon: '🏛️'
        },
      ] as item}
        <div class="bg-white rounded-xl p-6 border border-slate-200 hover:border-primary-200 hover:shadow-md transition-all duration-300 group">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-xl group-hover:bg-primary-100 transition-colors flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <span class="text-[10px] font-bold text-primary-400 tracking-wider">{item.num}</span>
              <h3 class="font-semibold text-slate-900 text-sm leading-snug mt-0.5">{item.title}</h3>
              <p class="text-slate-500 text-xs mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
