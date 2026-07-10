<script>
  let { about } = $props()
  let greetingLines = $derived(String(about?.about_greeting || '').split('\n'))
  let blocks = $derived(parseBody(about?.about_body || ''))

  function parseBody(text) {
    const sections = String(text).split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)
    const result = []
    for (const section of sections) {
      const lines = section.split('\n').map((line) => line.trim()).filter(Boolean)
      if (lines.every((line) => line.startsWith('- '))) {
        result.push({ type: 'list', items: lines.map((line) => line.replace(/^-\s*/, '')) })
      } else {
        result.push({ type: 'paragraph', text: section })
      }
    }
    return result
  }
</script>

<section id="tentang" class="py-20 md:py-28 bg-white">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl">
      <!-- Section label -->
      <div class="flex items-center gap-3 mb-6">
        <div class="w-10 h-[2px] bg-gold-500"></div>
        <span class="text-gold-600 text-sm font-semibold uppercase tracking-widest">Tentang</span>
      </div>

      <h2 class="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
        {about?.about_title}
      </h2>

      <div class="space-y-5 text-slate-600 leading-relaxed text-[15px]">
        {#if greetingLines.length}
          <p class="text-lg text-slate-700 font-medium leading-relaxed">
            {#each greetingLines as line, i}
              {#if i === 0}
                {line}
              {:else}
                <br/><span class="text-slate-500">{line}</span>
              {/if}
            {/each}
          </p>
        {/if}

        {#each blocks as block, index}
          {#if block.type === 'list'}
            <ul class="space-y-3 ml-1">
              {#each block.items as item}
                <li class="flex gap-3">
                  <span class="w-1.5 h-1.5 bg-gold-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          {:else}
            <p class={index === blocks.length - 1 ? 'text-slate-500 italic' : ''}>{block.text}</p>
          {/if}
        {/each}
      </div>
    </div>
  </div>
</section>
