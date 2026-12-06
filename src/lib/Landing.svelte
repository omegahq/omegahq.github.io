<script lang="ts">
  import { copy, paths, APK_URL, RELEASES_URL, APP_URL, REPO_URL, SITE_URL, type Lang } from './content';

  import { User, Users, HeartHandshake, ClipboardCheck, CalendarCheck, Gamepad2, ChartLine, UsersRound, Images, Mic, Languages, Sun, Moon, Monitor } from '@lucide/svelte';

  // One icon per card, in the same order as the copy in content.ts.
  const whoIcons = [User, Users, HeartHandshake];
  const featureIcons = [ClipboardCheck, CalendarCheck, Gamepad2, ChartLine, UsersRound, Images, Mic, Languages];

  // App screenshots live in src/lib/assets/screens/. Name them NN-slug.light.jpg and NN-slug.dark.jpg (png/webp work too).
  // A slot shows only when both themes exist, so the row never changes shape. A file with no .light/.dark suffix is used for both.
  const found = import.meta.glob('./assets/screens/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
  const slots: Record<string, { light?: string; dark?: string }> = {};
  for (const [path, url] of Object.entries(found)) {
    const m = path.match(/\/([^/]+?)(?:\.(light|dark))?\.(?:png|jpe?g|webp)$/);
    if (!m) continue;
    const slot = (slots[m[1]] ??= {});
    if (m[2]) slot[m[2] as 'light' | 'dark'] = url;
    else slot.light = slot.dark = url;
  }
  const shotSlots = Object.keys(slots).sort().filter((k) => slots[k].light && slots[k].dark).map((k) => slots[k] as { light: string; dark: string });
  const showPlaceholders = import.meta.env.DEV || import.meta.env.VITE_SHOW_PLACEHOLDERS === '1';

  import { onMount } from 'svelte';

  type Theme = 'system' | 'light' | 'dark';
  let theme = $state<Theme>('system');
  onMount(() => {
    const a = document.documentElement.getAttribute('data-theme');
    theme = a === 'light' || a === 'dark' ? a : 'system';
  });
  function setTheme(t: Theme) {
    theme = t;
    const root = document.documentElement;
    if (t === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', t);
    try {
      if (t === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', t);
    } catch {}
  }
  const themeOpts = [{ v: 'light', Icon: Sun }, { v: 'dark', Icon: Moon }, { v: 'system', Icon: Monitor }] as const;

  let { lang }: { lang: Lang } = $props();
  const c = $derived(copy[lang]);
  const shots = $derived(shotSlots.length ? shotSlots.map((sl, i) => ({ src: sl.light, dark: sl.dark, caption: c.shots.captions[i] ?? '' })) : showPlaceholders ? c.shots.captions.map((caption) => ({ src: '', dark: '', caption })) : []);
  const other: Lang = $derived(lang === 'en' ? 'ar' : 'en');
  const icons = ['M12 3a5 5 0 0 0-5 5c0 1.5.6 2.8 1.6 3.8L9 21h6l.4-9.2A5 5 0 0 0 12 3Z', 'M12 5C7 5 3 12 3 12s4 7 9 7 9-7 9-7-4-7-9-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM17 13v7M13 16.5h7', 'M3 12h4l3-8 4 16 3-8h4', 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6'];

  function reveal(node: HTMLElement, delay = 0) {
    node.classList.add('reveal');
    node.style.setProperty('--d', delay + 'ms');
    if (typeof IntersectionObserver === 'undefined') { node.classList.add('in'); return; }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { node.classList.add('in'); io.disconnect(); } }),
      { threshold: 0.15 }
    );
    io.observe(node);
    return { destroy: () => io.disconnect() };
  }
</script>

<svelte:head>
  <title>{c.metaTitle}</title>
  <meta name="description" content={c.metaDescription} />
  <link rel="canonical" href={SITE_URL + paths[lang]} />
  <link rel="alternate" hreflang="en" href={SITE_URL + paths.en} />
  <link rel="alternate" hreflang="ar" href={SITE_URL + paths.ar} />
  <link rel="alternate" hreflang="x-default" href={SITE_URL + paths.en} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={c.metaTitle} />
  <meta property="og:description" content={c.metaDescription} />
  <meta property="og:url" content={SITE_URL + paths[lang]} />
  <meta property="og:locale" content={lang === 'ar' ? 'ar' : 'en'} />
  <meta property="og:locale:alternate" content={lang === 'ar' ? 'en' : 'ar'} />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black">{c.skip}</a>

<header class="hero-bg relative overflow-hidden border-b border-line">
  <div class="glow pointer-events-none absolute -top-24 end-0 size-[28rem] rounded-full bg-heroglow blur-3xl" aria-hidden="true"></div>
  <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
    <a href={paths[lang]} class="flex items-center gap-2.5 font-semibold tracking-wide text-hero">
      <img src="/logo.svg" alt="" width="34" height="31" />
      <span>{lang === 'ar' ? 'أوميغا' : 'Omega'}</span>
    </a>
    <nav class="flex items-center gap-1 text-sm sm:gap-4" aria-label="Main">
      <a class="hidden px-2 py-1 text-hero2 hover:text-hero md:inline" href="#who">{c.nav.who}</a>
      <a class="hidden px-2 py-1 text-hero2 hover:text-hero md:inline" href="#features">{c.nav.features}</a>
      <a class="hidden px-2 py-1 text-hero2 hover:text-hero md:inline" href="#how">{c.nav.how}</a>
      <div class="theme-toggle" role="group" aria-label={c.theme.label}>
        {#each themeOpts as o}
          <button type="button" aria-pressed={theme === o.v} aria-label={c.theme[o.v]} title={c.theme[o.v]} onclick={() => setTheme(o.v)}>
            <o.Icon class="size-4" strokeWidth={2} aria-hidden="true" />
          </button>
        {/each}
      </div>
      <a
        href={paths[other]}
        hreflang={other}
        lang={other}
        aria-label={c.toggleAria}
        class="rounded-full border border-heroline bg-herochip px-4 py-1.5 font-medium text-hero hover:border-accent"
        >{c.toggleLabel}</a
      >
    </nav>
  </div>

  <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.15fr_1fr] md:pb-24 md:pt-16">
    <div>
      <p class="enter text-sm font-medium text-heroeyebrow">{c.hero.eyebrow}</p>
      <h1 style="--d: 100ms" class="enter mt-3 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
        {c.hero.title}<br /><span class="grad-text">{c.hero.titleAccent}</span>
      </h1>
      <p style="--d: 200ms" class="enter mt-5 max-w-xl text-lg leading-relaxed text-hero2">{c.hero.lead}</p>
      <div class="enter mt-8 flex flex-wrap items-center gap-3" style="--d: 300ms">
        <a href={APK_URL} class="btn-quiet inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-colors"><svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>{c.hero.download}</a>
        <a href={APP_URL} class="cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-colors">{c.hero.tryNow}<svg class="size-4 rtl:-scale-x-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
      </div>
      <p class="enter mt-4 text-sm text-hero3" style="--d: 420ms">{c.hero.note} <a class="underline hover:text-hero" href={RELEASES_URL}>{c.hero.releases}</a></p>
    </div>

    <div style="--d: 250ms" class="enter hero-card float rounded-3xl p-6 shadow-2xl shadow-black/40 sm:p-8" aria-label={c.skills.title} role="group">
      <img src="/logo.svg" alt="" width="64" height="58" class="mb-4" />
      <h2 class="text-xl font-semibold text-white">{c.skills.title}</h2>
      <ul class="mt-5 space-y-2.5">
        {#each c.skills.items as s, i}
          <li class="flex items-center gap-3 rounded-2xl bg-black/20 px-4 py-3 text-white">
            <svg class="size-5 shrink-0 text-[#5ed6c8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={icons[i]} /></svg>
            <span class="font-medium">{s}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</header>

<main id="main">
  <section id="about" class="sec-bg scroll-mt-4 pb-16 md:pb-24"><div class="mx-auto max-w-4xl px-5 pt-16 text-center md:pt-24">
    <h2 use:reveal class="text-3xl font-bold sm:text-4xl">{c.about.title}</h2>
    <p use:reveal={100} class="mt-4 text-lg leading-relaxed text-ink2">{c.about.body}</p>
    <p use:reveal={200} class="mt-3 leading-relaxed text-ink2">{c.about.body2}</p>
  </div>
  </section>

  <section id="who" class="sec-alt scroll-mt-4"><div class="mx-auto max-w-6xl px-5 py-16 md:py-24">
    <h2 use:reveal class="text-3xl font-bold sm:text-4xl">{c.who.title}</h2>
    <p class="mt-3 max-w-2xl text-ink2">{c.who.lead}</p>
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      {#each c.who.items as it, i}
        {@const Icon = whoIcons[i]}
        <article use:reveal={i * 100} class="lift rounded-2xl border border-line bg-surface p-6">
          <span class="ico mb-4 flex size-11 items-center justify-center rounded-xl bg-tint text-accent"><Icon class="size-6" strokeWidth={1.8} aria-hidden="true" /></span>
          <h3 class="text-lg font-semibold text-accent">{it.title}</h3>
          <p class="mt-2 leading-relaxed text-ink2">{it.body}</p>
        </article>
      {/each}
    </div>
  </div>
  </section>

  <section id="features" class="sec-band scroll-mt-4 py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-5">
      <h2 use:reveal class="text-3xl font-bold sm:text-4xl">{c.features.title}</h2>
      <p class="mt-3 max-w-2xl text-ink2">{c.features.lead}</p>
      <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {#each c.features.items as it, i}
          {@const Icon = featureIcons[i]}
          <article use:reveal={(i % 3) * 100} class="lift rounded-2xl border border-line bg-surface p-6">
            <span class="ico mb-4 flex size-11 items-center justify-center rounded-xl bg-tint text-accent"><Icon class="size-6" strokeWidth={1.8} aria-hidden="true" /></span>
            <h3 class="font-semibold">{it.title}</h3>
            <p class="mt-2 leading-relaxed text-ink2">{it.body}</p>
          </article>
        {/each}
      </div>
    </div>
  </section>

  {#if shots.length}
    <section id="screens" class="sec-alt scroll-mt-4 py-16 md:py-24">
      <div class="mx-auto max-w-6xl px-5">
        <h2 use:reveal class="text-3xl font-bold sm:text-4xl">{c.shots.title}</h2>
        <p class="mt-3 max-w-2xl text-ink2">{c.shots.lead}</p>
      </div>
      <ul style="--w: {shots.length <= 4 ? 240 : 190}px" class="shots mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4" aria-label={c.shots.title}>
        {#each shots as sh, i}
          <li use:reveal={i * 80} class="w-[200px] shrink-0 snap-center sm:w-[220px] lg:w-[var(--w)]">
            <figure>
              <div class="phone">
                {#if sh.src}
                  <img class="shot-light" src={sh.src} alt={sh.caption} loading="lazy" decoding="async" />
                  <img class="shot-dark" src={sh.dark} alt={sh.caption} loading="lazy" decoding="async" />
                {:else}
                  <div class="flex h-full items-center justify-center text-sm text-ink3">{c.shots.placeholder} {i + 1}</div>
                {/if}
              </div>
              <figcaption class="mt-3 text-center text-sm text-ink2">{sh.caption}</figcaption>
            </figure>
          </li>
        {/each}
      </ul>
    </section>
  {/if}

  <section id="how" class="sec-bg scroll-mt-4"><div class="mx-auto max-w-6xl px-5 py-16 md:py-24">
    <h2 use:reveal class="text-3xl font-bold sm:text-4xl">{c.how.title}</h2>
    <p class="mt-3 max-w-2xl text-ink2">{c.how.lead}</p>
    <ol class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {#each c.how.steps as st, i}
        <li use:reveal={i * 100} class="lift rounded-2xl border border-line bg-surface p-6">
          <span class="flex size-9 items-center justify-center rounded-full bg-accent font-bold text-accentink" aria-hidden="true">{lang === 'ar' ? ['١', '٢', '٣', '٤'][i] : i + 1}</span>
          <h3 class="mt-4 font-semibold">{st.title}</h3>
          <p class="mt-2 leading-relaxed text-ink2">{st.body}</p>
        </li>
      {/each}
    </ol>
  </div>
  </section>

  <section class="hero-bg">
    <div use:reveal class="mx-auto max-w-3xl px-5 py-16 text-center md:py-20">
      <h2 class="text-3xl font-bold sm:text-4xl">{c.closing.title}</h2>
      <p class="mt-3 text-hero2">{c.closing.body}</p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href={APK_URL} class="btn-quiet inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-colors"><svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>{c.hero.download}</a>
        <a href={APP_URL} class="cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-colors">{c.hero.tryNow}<svg class="size-4 rtl:-scale-x-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
      </div>
      <p class="mt-4 text-sm text-hero3"><a class="underline hover:text-hero" href={RELEASES_URL}>{c.hero.releases}</a></p>
    </div>
  </section>
</main>

<footer class="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-ink3 sm:flex-row sm:items-center sm:justify-between">
  <p>{c.disclaimer}</p>
  <p class="flex items-center gap-4">
    <a class="hover:text-ink" href={REPO_URL}>{c.footer.source}</a>
    <a class="hover:text-ink" href={paths[other]} hreflang={other} lang={other}>{c.toggleLabel}</a>
  </p>
</footer>
