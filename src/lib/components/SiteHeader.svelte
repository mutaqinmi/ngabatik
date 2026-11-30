<script lang="ts">
	import Menu from '@lucide/svelte/icons/menu';
	import Search from '@lucide/svelte/icons/search';
	import X from '@lucide/svelte/icons/x';
	import { resolve } from '$app/paths';

	type Props = {
		activePage?: 'home' | 'products' | 'education' | 'about';
	};

	let { activePage = 'home' }: Props = $props();
	let menuOpen = $state(false);
	let query = $state('');
</script>

<div class="ornament" aria-hidden="true"></div>
<header class="topbar">
	<a class="brand" href={resolve('/')} aria-label="NgaBatik home">
		<span>Nga</span><strong>Batik</strong>
	</a>

	<button
		class="menu-toggle"
		type="button"
		aria-label="Buka menu"
		aria-expanded={menuOpen}
		onclick={() => (menuOpen = !menuOpen)}
	>
		{#if menuOpen}
			<X size={20} strokeWidth={1.8} aria-hidden="true" />
		{:else}
			<Menu size={20} strokeWidth={1.8} aria-hidden="true" />
		{/if}
	</button>

	<nav class:open={menuOpen} aria-label="Navigasi utama">
		<a class:active={activePage === 'home'} href={resolve('/')}>Jelajahi</a>
		<a class:active={activePage === 'products'} href={resolve('/products')}>Galeri</a>
		<a
			class:active={activePage === 'education'}
			href={resolve('/education/[slug]', { slug: 'ar' })}
		>
			Edukasi
		</a>
		<a class:active={activePage === 'about'} href={resolve('/about')}>Tentang</a>
	</nav>

	<form class="search" action="/products" method="GET">
		<Search size={18} strokeWidth={1.8} aria-hidden="true" />
		<input
			aria-label="Telusuri produk batik"
			name="q"
			bind:value={query}
			placeholder="Telusuri Produk Batik ..."
		/>
	</form>
	<a class="partner-login" href={resolve('/partner/login')}>Masuk Mitra</a>
</header>
