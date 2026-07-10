export const API_BASE = import.meta.env.VITE_API_BASE || 'https://profkusmardi-api.arsena.workers.dev'

export const fallbackContent = {
  settings: {},
  hero: {
    site_title: 'Prof. Kusmardi',
    hero_badge_text: 'Guru Besar Fakultas Kedokteran UI',
    hero_title: 'Prof. Dr. Drs. H.\nKusmardi, MSc, CIRR',
    hero_highlight: 'Kusmardi',
    hero_subtitle: 'Department of Pathology Anatomic\nFaculty of Medicine, Universitas Indonesia',
    hero_photo_url: '',
    hero_cta_primary_label: 'Penelitian',
    hero_cta_primary_href: '#penelitian',
    hero_cta_secondary_label: 'Hubungi Saya',
    hero_cta_secondary_href: '#kontak',
  },
  about: {
    about_title: 'Selamat Datang di Website Akademik',
    about_greeting: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ\nٱلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ ٱللَّٰهِ وَبَرَكَاتُهُ',
    about_body: `Dengan rahmat Allah Subhanahu wata'ala, website ini berhasil dibangun dan diisi dengan aktivitas keseharian dalam tridharma perguruan tinggi. Sungguh website ini dibangun tidak ada niat 'ujub, riya', dan maksud menonjolkan diri di muka umum.

Website ini dibangun untuk:

- Barangkali website ini dapat memberikan informasi tentang rekam jejak yang dapat diangkat menjadi ajang silaturrahmi keilmuan (dalam istilah sekarang: kolaborasi tridharma).
- Menjadi informasi bagi mahasiswa untuk mendapatkan bahan informasi perkuliahan, penelitian, dan lain sebagainya.
- Merekam kegiatan saya pribadi untuk menjadi bahan isian beban kerja dosen (mengisinya benar-benar beban, BKD) via SISTER, sebagai kewajiban setiap dosen setiap semester.
- Memberikan semangat kepada anak-anak, cucu-cucu, handai taulan yang jauh di Sumenep untuk selalu menuntut ilmu sampai jauh tanpa memandang usia, sampai nafas telah Allah hentikan.
- Maksud baik lainnya.

Tiada gading yang tak retak, bila tidak dapat menyediakan semuanya, mungkin bisa ditelusur di website Scopus, SINTA, WoS, Google Scholar, dan lainnya yang linknya tersedia di bagian kontak.

Semoga bermanfaat.
وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ`,
  },
  affiliations: [
    { title: 'Department of Pathology Anatomic', description: 'Departemen Patologi Anatomi, Fakultas Kedokteran Universitas Indonesia', icon: '🔬' },
    { title: 'Drug Development Research Center', description: 'Indonesia Medical Education and Research Institute (IMERI)', icon: '💊' },
    { title: 'Human Cancer Research Center', description: 'IMERI, Fakultas Kedokteran Universitas Indonesia', icon: '🧬' },
    { title: 'Doctoral Program in Biomedical Sciences', description: 'Program Doktoral Ilmu Biomedik, FKUI', icon: '🎓' },
    { title: 'Pathobiology Research Group', description: 'Kelompok Riset Patobiologi, FKUI', icon: '🧪' },
    { title: 'Faculty of Medicine', description: 'Universitas Indonesia, Salemba — Jakarta', icon: '🏛️' },
  ],
  research_meta: {
    research_intro: 'Fokus riset dalam patologi anatomi, pengembangan obat, dan penelitian kanker di Indonesia.',
    research_highlight_title: 'Fokus Utama',
    research_highlight_body: 'Penelitian utama berfokus pada pengembangan model kanker kolorektal pada hewan coba dan eksplorasi potensi tanaman obat Indonesia sebagai agen kemopreventif.',
    research_highlight_link_text: 'Human Cancer Research Center, IMERI',
  },
  research_areas: [
    { title: 'Patologi Anatomi & Histopatologi', description: 'Penelitian diagnostik jaringan dan sel untuk identifikasi penyakit, termasuk pengembangan metode pewarnaan dan analisis morfologi.', tags: ['Histopatologi', 'Diagnostik', 'Morfologi'] },
    { title: 'Penelitian Kanker', description: 'Studi mekanisme karsinogenesis, biomarker kanker, dan pengembangan model hewan coba untuk penelitian kanker kolorektal.', tags: ['Karsinogenesis', 'Biomarker', 'Kolorektal'] },
    { title: 'Pengembangan Obat Herbal', description: 'Riset potensi tanaman obat Indonesia sebagai agen kemopreventif dan terapi komplementer berbasis bukti ilmiah.', tags: ['Herbal', 'Kemopreventif', 'Fitofarmaka'] },
    { title: 'Patobiologi Molekuler', description: 'Investigasi mekanisme molekuler penyakit pada level seluler dan genetik untuk pemahaman patogenesis yang lebih mendalam.', tags: ['Molekuler', 'Genetik', 'Patogenesis'] },
  ],
  stats: [
    { value: '30+', label: 'Tahun Riset', icon: '📅', section: 'research' },
    { value: '100+', label: 'Publikasi', icon: '📄', section: 'research' },
    { value: '50+', label: 'Mahasiswa Bimbingan', icon: '👨‍🎓', section: 'research' },
    { value: '20+', label: 'Hibah Penelitian', icon: '🏆', section: 'research' },
  ],
  publications_meta: {
    publications_intro: 'Beberapa publikasi ilmiah di jurnal internasional dan nasional terakreditasi. Daftar lengkap tersedia di Scopus, Google Scholar, dan SINTA.',
  },
  publications: [
    { title: 'Chemopreventive effect of Phaleria macrocarpa fruit extract on colorectal carcinogenesis', journal: 'Asian Pacific Journal of Cancer Prevention', year: '2023', type: 'Journal', url: '' },
    { title: 'Histopathological analysis of AOM/DSS-induced colorectal carcinogenesis model in mice', journal: 'Medical Journal of Indonesia', year: '2023', type: 'Journal', url: '' },
    { title: 'Anti-inflammatory activity of Indonesian herbal medicine on colitis-associated colorectal cancer', journal: 'Pharmacognosy Journal', year: '2022', type: 'Journal', url: '' },
    { title: 'Expression of Ki-67 and COX-2 in colorectal adenocarcinoma: a clinicopathological study', journal: 'Indonesian Journal of Pathology', year: '2022', type: 'Journal', url: '' },
    { title: 'Molecular mechanism of curcumin in colorectal cancer prevention: a systematic review', journal: 'Systematic Reviews in Pharmacy', year: '2021', type: 'Review', url: '' },
    { title: 'Immunohistochemical study of p53 and BCL-2 in colorectal carcinoma tissue', journal: 'Journal of Physics: Conference Series', year: '2021', type: 'Conference', url: '' },
    { title: 'Protective effect of mahkota dewa on colon epithelial dysplasia in mice model', journal: 'Advanced Science Letters', year: '2020', type: 'Journal', url: '' },
    { title: 'Apoptosis induction by ethanolic extract of Annona muricata leaves on colorectal cancer cells', journal: 'Pharmacognosy Magazine', year: '2020', type: 'Journal', url: '' },
  ],
  teaching_meta: {
    teaching_intro: 'Mata kuliah yang diampu dan kegiatan bimbingan mahasiswa di berbagai jenjang pendidikan.',
    teaching_quote: 'Selalu menuntut ilmu sampai jauh tanpa memandang usia, sampai nafas telah Allah hentikan.',
  },
  courses: [
    { name: 'Patologi Anatomi', level: 'S1 Kedokteran', semester: 'Ganjil & Genap' },
    { name: 'Histopatologi Khusus', level: 'S2 Biomedik', semester: 'Ganjil' },
    { name: 'Patobiologi Molekuler', level: 'S3 Biomedik', semester: 'Genap' },
    { name: 'Metodologi Penelitian Biomedik', level: 'S2 & S3', semester: 'Ganjil' },
    { name: 'Onkopatologi', level: 'Sp. Patologi Anatomi', semester: 'Genap' },
  ],
  supervisions: [
    { level: 'Doktor (S3)', count: '10+', description: 'Promotor & Ko-Promotor disertasi program Ilmu Biomedik' },
    { level: 'Magister (S2)', count: '20+', description: 'Pembimbing tesis program Ilmu Biomedik & Patologi' },
    { level: 'Spesialis', count: '15+', description: 'Pembimbing PPDS Patologi Anatomi' },
    { level: 'Sarjana (S1)', count: '30+', description: 'Pembimbing skripsi mahasiswa kedokteran' },
  ],
  contact: {
    contact_intro: 'Untuk keperluan kolaborasi penelitian, bimbingan, atau informasi akademik lainnya.',
    contact_institution: 'Fakultas Kedokteran, Universitas Indonesia',
    contact_address: 'Jl. Salemba Raya No. 6, Jakarta Pusat 10430',
    contact_department: 'Departemen Patologi Anatomi',
    contact_department_location: 'Gedung IMERI, Lantai 3',
    contact_email: 'kusmardi.pa@ui.ac.id',
    contact_email_note: 'Email institusi',
    contact_map_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.84513!3d-6.1944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f422e09b6e7b%3A0x65e8b5a801e6e7e0!2sFakultas%20Kedokteran%20Universitas%20Indonesia!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
    contact_note: 'Untuk keperluan bimbingan mahasiswa, silakan menghubungi melalui email institusi atau datang langsung ke Departemen Patologi Anatomi FKUI pada jam kerja (Senin–Jumat, 08.00–16.00 WIB).',
  },
  academic_profiles: [
    { name: 'Scopus', url: 'https://www.scopus.com/', color_class: 'bg-orange-50 text-orange-700 border-orange-200' },
    { name: 'Google Scholar', url: 'https://scholar.google.com/', color_class: 'bg-blue-50 text-blue-700 border-blue-200' },
    { name: 'SINTA', url: 'https://sinta.kemdikbud.go.id/', color_class: 'bg-green-50 text-green-700 border-green-200' },
    { name: 'Web of Science', url: 'https://www.webofscience.com/', color_class: 'bg-purple-50 text-purple-700 border-purple-200' },
    { name: 'ORCID', url: 'https://orcid.org/', color_class: 'bg-lime-50 text-lime-700 border-lime-200' },
    { name: 'ResearchGate', url: 'https://www.researchgate.net/', color_class: 'bg-teal-50 text-teal-700 border-teal-200' },
  ],
  footer: {
    footer_name: 'Prof. Dr. Drs. H. Kusmardi, MSc, CIRR',
    footer_tagline: 'Guru Besar Patologi Anatomi — Fakultas Kedokteran Universitas Indonesia',
    footer_copyright: '© 2024 profkusmardi.site',
    footer_description: 'Website Akademik Tridharma Perguruan Tinggi',
  },
}

export function mergeContent(remote) {
  const merged = {
    ...fallbackContent,
    ...remote,
    hero: { ...fallbackContent.hero, ...(remote?.hero || {}) },
    about: { ...fallbackContent.about, ...(remote?.about || {}) },
    research_meta: { ...fallbackContent.research_meta, ...(remote?.research_meta || {}) },
    publications_meta: { ...fallbackContent.publications_meta, ...(remote?.publications_meta || {}) },
    teaching_meta: { ...fallbackContent.teaching_meta, ...(remote?.teaching_meta || {}) },
    contact: { ...fallbackContent.contact, ...(remote?.contact || {}) },
    footer: { ...fallbackContent.footer, ...(remote?.footer || {}) },
  }
  return merged
}
