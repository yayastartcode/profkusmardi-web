<section id="kontak" class="py-20 md:py-28 bg-slate-50">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Section label -->
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-[2px] bg-gold-500"></div>
      <span class="text-gold-600 text-sm font-semibold uppercase tracking-widest">Kontak</span>
    </div>

    <h2 class="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-slate-900 mb-4">
      Informasi Kontak
    </h2>
    <p class="text-slate-500 max-w-2xl mb-12">
      Untuk keperluan kolaborasi penelitian, bimbingan, atau informasi akademik lainnya.
    </p>

    <div class="grid md:grid-cols-2 gap-10">
      <!-- Contact Info -->
      <div class="space-y-4">
        {#each [
          { icon: '🏛️', label: 'Institusi', value: 'Fakultas Kedokteran, Universitas Indonesia', sub: 'Jl. Salemba Raya No. 6, Jakarta Pusat 10430' },
          { icon: '🔬', label: 'Departemen', value: 'Departemen Patologi Anatomi', sub: 'Gedung IMERI, Lantai 3' },
          { icon: '📧', label: 'Email', value: 'kusmardi.pa@ui.ac.id', sub: 'Email institusi' },
        ] as contact}
          <div class="bg-white rounded-xl p-5 border border-slate-200 flex gap-4 items-start">
            <div class="w-11 h-11 bg-primary-50 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
              {contact.icon}
            </div>
            <div>
              <p class="text-slate-400 text-xs font-medium uppercase tracking-wider">{contact.label}</p>
              <p class="font-medium text-slate-900 text-sm mt-0.5">{contact.value}</p>
              <p class="text-slate-500 text-xs mt-0.5">{contact.sub}</p>
            </div>
          </div>
        {/each}

        <!-- Academic Profiles -->
        <div class="bg-white rounded-xl p-5 border border-slate-200">
          <p class="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3">Profil Akademik</p>
          <div class="grid grid-cols-2 gap-2">
            {#each [
              { name: 'Scopus', url: 'https://www.scopus.com/', color: 'bg-orange-50 text-orange-700 border-orange-200' },
              { name: 'Google Scholar', url: 'https://scholar.google.com/', color: 'bg-blue-50 text-blue-700 border-blue-200' },
              { name: 'SINTA', url: 'https://sinta.kemdikbud.go.id/', color: 'bg-green-50 text-green-700 border-green-200' },
              { name: 'Web of Science', url: 'https://www.webofscience.com/', color: 'bg-purple-50 text-purple-700 border-purple-200' },
              { name: 'ORCID', url: 'https://orcid.org/', color: 'bg-lime-50 text-lime-700 border-lime-200' },
              { name: 'ResearchGate', url: 'https://www.researchgate.net/', color: 'bg-teal-50 text-teal-700 border-teal-200' },
            ] as profile}
              <a href={profile.url} target="_blank" class="border rounded-lg px-3 py-2.5 text-xs font-medium text-center hover:shadow-sm transition-all {profile.color}">
                {profile.name} ↗
              </a>
            {/each}
          </div>
        </div>
      </div>

      <!-- Map -->
      <div class="space-y-4">
        <div class="rounded-xl overflow-hidden border border-slate-200 h-[320px]">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.84513!3d-6.1944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f422e09b6e7b%3A0x65e8b5a801e6e7e0!2sFakultas%20Kedokteran%20Universitas%20Indonesia!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
            width="100%" 
            height="100%" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
            title="Lokasi FKUI Salemba"
          ></iframe>
        </div>

        <!-- Note -->
        <div class="bg-gold-50 border border-gold-200 rounded-xl p-4">
          <p class="text-gold-800 text-xs leading-relaxed">
            <strong>Catatan:</strong> Untuk keperluan bimbingan mahasiswa, silakan menghubungi melalui 
            email institusi atau datang langsung ke Departemen Patologi Anatomi FKUI pada jam kerja 
            (Senin–Jumat, 08.00–16.00 WIB).
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
