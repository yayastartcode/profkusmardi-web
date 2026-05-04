<script>
  let mobileOpen = $state(false)
  let scrolled = $state(false)

  const links = [
    { href: '#tentang', label: 'Tentang' },
    { href: '#afiliasi', label: 'Afiliasi' },
    { href: '#penelitian', label: 'Penelitian' },
    { href: '#publikasi', label: 'Publikasi' },
    { href: '#pengajaran', label: 'Pengajaran' },
    { href: '#kontak', label: 'Kontak' },
  ]

  $effect(() => {
    const onScroll = () => { scrolled = window.scrollY > 50 }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  })
</script>

<header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16 md:h-20">
      <a href="#" class="font-[family-name:var(--font-heading)] text-lg md:text-xl font-semibold {scrolled ? 'text-primary-900' : 'text-white'}">
        Prof. Kusmardi
      </a>

      <!-- Desktop -->
      <nav class="hidden md:flex items-center gap-7">
        {#each links as link}
          <a href={link.href} class="text-sm font-medium transition-colors {scrolled ? 'text-slate-600 hover:text-primary-700' : 'text-white/80 hover:text-white'}">
            {link.label}
          </a>
        {/each}
      </nav>

      <!-- Mobile toggle -->
      <button onclick={() => mobileOpen = !mobileOpen} class="md:hidden p-2 {scrolled ? 'text-slate-700' : 'text-white'}" aria-label="Menu">
        {#if mobileOpen}
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        {:else}
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        {/if}
      </button>
    </div>

    {#if mobileOpen}
      <nav class="md:hidden pb-4 bg-white rounded-b-xl shadow-lg -mx-4 px-4">
        {#each links as link}
          <a href={link.href} onclick={() => mobileOpen = false} class="block py-2.5 text-sm text-slate-700 hover:text-primary-700 font-medium border-b border-slate-100 last:border-0">
            {link.label}
          </a>
        {/each}
      </nav>
    {/if}
  </div>
</header>
