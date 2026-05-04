<section id="tentang" class="py-20 md:py-28 bg-white">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl">
      <!-- Section label -->
      <div class="flex items-center gap-3 mb-6">
        <div class="w-10 h-[2px] bg-gold-500"></div>
        <span class="text-gold-600 text-sm font-semibold uppercase tracking-widest">Tentang</span>
      </div>

      <h2 class="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
        Selamat Datang di Website Akademik
      </h2>

      <div class="space-y-5 text-slate-600 leading-relaxed text-[15px]">
        <p class="text-lg text-slate-700 font-medium leading-relaxed">
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          <br/>
          <span class="text-slate-500">ٱلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ ٱللَّٰهِ وَبَرَكَاتُهُ</span>
        </p>

        <p>
          Dengan rahmat Allah Subhanahu wata'ala, website ini berhasil dibangun dan diisi dengan 
          aktivitas keseharian dalam tridharma perguruan tinggi. Sungguh website ini dibangun tidak 
          ada niat 'ujub, riya', dan maksud menonjolkan diri di muka umum.
        </p>

        <p>Website ini dibangun untuk:</p>

        <ul class="space-y-3 ml-1">
          {#each [
            'Barangkali website ini dapat memberikan informasi tentang rekam jejak yang dapat diangkat menjadi ajang silaturrahmi keilmuan (dalam istilah sekarang: kolaborasi tridharma).',
            'Menjadi informasi bagi mahasiswa untuk mendapatkan bahan informasi perkuliahan, penelitian, dan lain sebagainya.',
            'Merekam kegiatan saya pribadi untuk menjadi bahan isian beban kerja dosen (mengisinya benar-benar beban, BKD) via SISTER, sebagai kewajiban setiap dosen setiap semester.',
            'Memberikan semangat kepada anak-anak, cucu-cucu, handai taulan yang jauh di Sumenep untuk selalu menuntut ilmu sampai jauh tanpa memandang usia, sampai nafas telah Allah hentikan.',
            'Maksud baik lainnya.',
          ] as item}
            <li class="flex gap-3">
              <span class="w-1.5 h-1.5 bg-gold-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>{item}</span>
            </li>
          {/each}
        </ul>

        <p>
          Tiada gading yang tak retak, bila tidak dapat menyediakan semuanya, mungkin bisa ditelusur 
          di website Scopus, SINTA, WoS, Google Scholar, dan lainnya yang linknya tersedia di bagian kontak.
        </p>

        <p class="text-slate-500 italic">
          Semoga bermanfaat.<br/>
          وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ
        </p>
      </div>
    </div>
  </div>
</section>
