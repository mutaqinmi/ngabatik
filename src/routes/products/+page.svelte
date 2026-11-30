<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { resolve } from '$app/paths';
	import { formatPrice } from '../../lib/data/products';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let query = $derived(data.initialQuery);
	let showFilters = $state(false);
	let selectedColor = $state('');
	let selectedSize = $state('');
	let maxPrice = $state(750000);

	const filteredProducts = $derived(
		data.products.filter((product) => {
			const matchesQuery = product.name.toLowerCase().includes(query.trim().toLowerCase());
			const matchesColor = !selectedColor || product.color === selectedColor;
			const matchesSize = !selectedSize || product.sizes.includes(selectedSize);
			return matchesQuery && matchesColor && matchesSize && product.price <= maxPrice;
		})
	);

	const trendingProducts = $derived(data.products.slice(0, 5));
</script>

<svelte:head>
	<title>Galeri Batik | NgaBatik</title>
	<meta name="description" content="Jelajahi koleksi batik Tasikmalaya dari pengrajin lokal." />
</svelte:head>

<SiteHeader activePage="products" />

<main class="catalog-page">
	<section class="catalog-intro">
		<h1>Temukan <em>Batik</em> Anda.</h1>
		<p>Temukan Batik dari beberapa toko lokal di Tasikmalaya.</p>
		<div class="catalog-search">
			<img src="/assets/figma/search.svg" alt="" />
			<input
				bind:value={query}
				aria-label="Telusuri Batik Tasikmalaya"
				placeholder="Telusuri Batik Tasikmalaya"
			/>
			<button
				class:pressed={showFilters}
				class="filter-toggle"
				type="button"
				aria-label="Tampilkan filter"
				aria-expanded={showFilters}
				onclick={() => (showFilters = !showFilters)}
			>
				<svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
					<path d="M4 7h7m4 0h5M4 17h3m4 0h9" />
					<circle cx="13" cy="7" r="2" />
					<circle cx="9" cy="17" r="2" />
				</svg>
			</button>
		</div>

		{#if showFilters}
			<div class="filter-panel">
				<div class="filter-group">
					<h2>Warna</h2>
					<div class="swatches">
						<button
							class:chosen={selectedColor === 'blue'}
							class="swatch blue"
							type="button"
							aria-label="Biru"
							onclick={() => (selectedColor = selectedColor === 'blue' ? '' : 'blue')}
						></button>
						<button
							class:chosen={selectedColor === 'green'}
							class="swatch green"
							type="button"
							aria-label="Hijau"
							onclick={() => (selectedColor = selectedColor === 'green' ? '' : 'green')}
						></button>
						<button class="swatch cream" type="button" aria-label="Krem"></button>
					</div>
				</div>
				<div class="filter-group price-filter">
					<label for="price">Harga <span>{formatPrice(maxPrice)}</span></label>
					<input id="price" type="range" min="0" max="750000" step="25000" bind:value={maxPrice} />
				</div>
				<div class="filter-group">
					<h2>Ukuran</h2>
					<div class="sizes">
						{#each ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as size (size)}
							<button
								class:selected={selectedSize === size}
								type="button"
								onclick={() => (selectedSize = selectedSize === size ? '' : size)}
							>
								{size}
							</button>
						{/each}
					</div>
				</div>
				<button
					class="reset-filter"
					type="button"
					onclick={() => {
						selectedColor = '';
						selectedSize = '';
						maxPrice = 750000;
					}}
				>
					Reset filter
				</button>
			</div>
		{/if}
	</section>

	<section class="catalog-section trending">
		<div class="section-mark" aria-hidden="true"></div>
		<h2>Trending Saat Ini</h2>
		<div class="product-row">
			{#each trendingProducts as product (product.id)}
				<a class="catalog-card" href={resolve('/products/[id]', { id: product.id })}>
					<div class="catalog-card-image">
						<img src={product.image} alt={product.name} />
					</div>
					<div class="catalog-card-copy">
						<p class="product-name">{product.name}</p>
						<p class="product-price">{formatPrice(product.price)}</p>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<section class="catalog-section recommendations">
		<div class="section-mark" aria-hidden="true"></div>
		<h2>Rekomendasi Untuk Anda</h2>
		<div class="product-grid">
			{#each filteredProducts as product (product.id)}
				<a class="catalog-card" href={resolve('/products/[id]', { id: product.id })}>
					<div class="catalog-card-image">
						<img src={product.image} alt={product.name} />
					</div>
					<div class="catalog-card-copy">
						<p class="product-name">{product.name}</p>
						<p class="product-price">{formatPrice(product.price)}</p>
					</div>
				</a>
			{/each}
		</div>
		{#if filteredProducts.length === 0}
			<p class="empty-state">Tidak ada batik yang cocok. Coba ubah kata pencarian atau filter.</p>
		{/if}
	</section>
</main>

<SiteFooter />

<style>
	.catalog-page {
		--content-width: 1062px;
		padding-bottom: 90px;
	}

	.catalog-intro {
		position: relative;
		max-width: 848px;
		margin: 0 auto;
		padding: 78px 24px 0;
		text-align: center;
	}

	h1,
	.catalog-section h2 {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-weight: 400;
	}

	h1 {
		font-size: clamp(42px, 5vw, 64px);
	}

	h1 em {
		color: var(--gold);
		font-style: normal;
	}

	.catalog-intro > p {
		margin: 18px 0 48px;
		font-size: 13px;
	}

	.catalog-search {
		height: 54px;
		display: flex;
		align-items: center;
		gap: 18px;
		padding: 0 22px;
		border-radius: 30px;
		background: #f5f5f5;
		text-align: left;
	}

	.catalog-search > img {
		width: 22px;
		height: 22px;
		opacity: 0.6;
	}

	.catalog-search input {
		min-width: 0;
		flex: 1;
		border: 0;
		outline: 0;
		background: transparent;
		font:
			12px 'Poppins',
			sans-serif;
	}

	.catalog-search input::placeholder {
		color: #aaa;
	}

	.filter-toggle {
		width: 38px;
		height: 38px;
		display: grid;
		place-items: center;
		border: 0;
		border-radius: 50%;
		background: transparent;
		cursor: pointer;
	}

	.filter-toggle:hover,
	.filter-toggle.pressed {
		background: #e8e8e8;
	}

	.filter-toggle svg {
		width: 20px;
		height: 20px;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
	}

	.filter-panel {
		position: absolute;
		z-index: 5;
		top: calc(100% - 4px);
		right: 24px;
		width: min(320px, calc(100vw - 48px));
		padding: 20px;
		border: 1px solid #e8e5e0;
		border-radius: 12px;
		background: white;
		box-shadow: 0 12px 30px rgba(34, 28, 20, 0.12);
		text-align: left;
	}

	.filter-group + .filter-group {
		margin-top: 20px;
	}

	.filter-group h2,
	.filter-group label {
		display: flex;
		justify-content: space-between;
		margin: 0 0 12px;
		font-size: 13px;
		font-weight: 500;
	}

	.filter-group label span {
		color: #777;
		font-weight: 400;
	}

	.swatches,
	.sizes {
		display: flex;
		gap: 10px;
	}

	.swatch {
		width: 28px;
		height: 28px;
		border: 2px solid white;
		border-radius: 50%;
		box-shadow: 0 0 0 1px #d5d5d5;
		cursor: pointer;
	}

	.swatch.chosen {
		box-shadow: 0 0 0 2px var(--gold);
	}

	.swatch.blue {
		background: #3a588a;
	}

	.swatch.green {
		background: #4a5844;
	}

	.swatch.cream {
		background: #e5d7b8;
	}

	.price-filter input {
		width: 100%;
		accent-color: var(--blue);
	}

	.sizes {
		flex-wrap: wrap;
		gap: 8px;
	}

	.sizes button {
		min-width: 36px;
		height: 32px;
		border: 1px solid #ddd;
		border-radius: 5px;
		background: white;
		font:
			12px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.sizes button.selected {
		border-color: var(--dark-blue);
		color: white;
		background: var(--dark-blue);
	}

	.reset-filter {
		margin-top: 18px;
		padding: 0;
		border: 0;
		color: var(--dark-blue);
		background: transparent;
		font:
			12px 'Poppins',
			sans-serif;
		text-decoration: underline;
		cursor: pointer;
	}

	.catalog-section {
		max-width: var(--content-width);
		margin: 92px auto 0;
		padding: 0 0;
	}

	.section-mark {
		width: 58px;
		height: 2px;
		margin-bottom: 26px;
		background: var(--gold);
	}

	.catalog-section h2 {
		margin-bottom: 28px;
		font-size: 28px;
	}

	.product-row,
	.product-grid {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 16px;
	}

	.product-row {
		overflow-x: auto;
		padding-bottom: 12px;
	}

	.catalog-card {
		min-width: 0;
		color: inherit;
		text-decoration: none;
	}

	.catalog-card-image {
		overflow: hidden;
		aspect-ratio: 200 / 252;
		background: #f3f3f3;
	}

	.catalog-card-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.25s ease;
	}

	.catalog-card:hover img {
		transform: scale(1.03);
	}

	.catalog-card-copy {
		padding-top: 12px;
	}

	.product-name,
	.product-price {
		margin: 0;
		font-size: 13px;
	}

	.product-name {
		font-weight: 400;
	}

	.product-price {
		margin-top: 5px;
		color: #666;
		font-size: 12px;
	}

	.recommendations {
		margin-top: 78px;
	}

	.empty-state {
		padding: 36px 0;
		color: #777;
		text-align: center;
	}

	@media (max-width: 1100px) {
		.catalog-section {
			max-width: calc(100% - 48px);
		}

		.product-row,
		.product-grid {
			grid-template-columns: repeat(3, minmax(170px, 1fr));
		}
	}

	@media (max-width: 720px) {
		.catalog-intro {
			padding-top: 56px;
		}

		.catalog-intro > p {
			margin-bottom: 32px;
		}

		.catalog-section {
			max-width: calc(100% - 40px);
			margin-top: 64px;
		}

		.product-row,
		.product-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 12px;
		}

		.catalog-section h2 {
			font-size: 25px;
		}
	}
</style>
