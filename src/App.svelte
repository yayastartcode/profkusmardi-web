<script>
  import { onMount } from 'svelte'
  import Header from './lib/components/Header.svelte'
  import Hero from './lib/components/Hero.svelte'
  import About from './lib/components/About.svelte'
  import Affiliations from './lib/components/Affiliations.svelte'
  import Research from './lib/components/Research.svelte'
  import Publications from './lib/components/Publications.svelte'
  import Teaching from './lib/components/Teaching.svelte'
  import Contact from './lib/components/Contact.svelte'
  import Footer from './lib/components/Footer.svelte'
  import { API_BASE, fallbackContent, mergeContent } from './lib/content.js'

  let content = $state(fallbackContent)
  let loading = $state(true)
  let failed = $state(false)

  onMount(async () => {
    try {
      const response = await fetch(`${API_BASE}/api/content`, { headers: { accept: 'application/json' } })
      if (!response.ok) throw new Error(`API ${response.status}`)
      const data = await response.json()
      content = mergeContent(data)
    } catch (error) {
      console.warn('Using fallback content:', error)
      content = fallbackContent
      failed = true
    } finally {
      loading = false
    }
  })
</script>

<div class="font-[family-name:var(--font-body)] bg-white text-slate-800">
  <Header title={content.hero.site_title} />
  {#if loading}
    <section class="relative min-h-[85vh] flex items-center overflow-hidden bg-primary-950">
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div class="animate-pulse max-w-3xl space-y-6">
          <div class="h-8 w-64 bg-white/20 rounded-full"></div>
          <div class="space-y-3">
            <div class="h-14 w-full bg-white/20 rounded-xl"></div>
            <div class="h-14 w-2/3 bg-white/20 rounded-xl"></div>
          </div>
          <div class="h-6 w-96 bg-white/10 rounded-lg"></div>
          <div class="flex gap-3"><div class="h-12 w-32 bg-white/20 rounded-lg"></div><div class="h-12 w-32 bg-white/10 rounded-lg"></div></div>
        </div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  {:else}
    {#if failed}
      <div class="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-gold-50 text-gold-800 border border-gold-200 rounded-full px-4 py-2 text-xs shadow-lg">
        Konten sementara dari fallback lokal.
      </div>
    {/if}
    <Hero hero={content.hero} />
    <About about={content.about} />
    <Affiliations items={content.affiliations} intro={content.settings?.affiliations_intro || 'Posisi akademik dan keanggotaan di Fakultas Kedokteran Universitas Indonesia.'} />
    <Research areas={content.research_areas} stats={content.stats} meta={content.research_meta} />
    <Publications publications={content.publications} profiles={content.academic_profiles} meta={content.publications_meta} />
    <Teaching courses={content.courses} supervisions={content.supervisions} meta={content.teaching_meta} />
    <Contact contact={content.contact} profiles={content.academic_profiles} />
    <Footer footer={content.footer} />
  {/if}
</div>
