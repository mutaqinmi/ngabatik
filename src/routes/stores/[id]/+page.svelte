<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { resolve } from '$app/paths';
	import { formatPrice } from '../../../lib/data/products';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const storeInitials = $derived(
		data.store.name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((part) => part[0])
			.join('')
			.toUpperCase()
	);
</script>

<svelte:head>
	<title>{data.store.name} | NgaBatik</title>
	<meta
		name="description"
		content={data.store.description || `Jelajahi koleksi ${data.store.name}.`}
	/>
</svelte:head>

<SiteHeader activePage="products" />

<main class="store-page">
	<a class="back-link" href={resolve('/products')}>← Kembali ke Galeri</a>
	<section class="store-hero">
		<div class="store-avatar">{storeInitials}</div>
		<div class="store-info">
			<p class="eyebrow">TOKO BATIK TASIKMALAYA</p>
			<h1>{data.store.name}</h1>
			<p>{data.store.description}</p>
			{#if data.store.phone}
				<a href={`tel:${data.store.phone}`}>Hubungi Penjual</a>
			{/if}
		</div>
	</section>

	<section class="store-about">
		<h2>Tentang Toko</h2>
		<p>{data.store.description || 'Temukan batik tulis Tasikmalaya dari pengrajin lokal.'}</p>
		{#if data.store.address}<p class="location">⌖ {data.store.address}</p>{/if}
	</section>

	<section class="store-catalog">
		<div class="section-title">
			<div>
				<h2>Semua Produk</h2>
				<p>{data.products.length} produk</p>
			</div>
			<a href={resolve('/products')}>Lihat Galeri</a>
		</div>
		<div class="store-products">
			{#each data.products as product (product.id)}
				<a href={resolve('/products/[id]', { id: product.id })}>
					<img src={product.image} alt={product.name} />
					<strong>{product.name}</strong>
					<span>{formatPrice(product.price)}</span>
				</a>
			{/each}
			{#if data.products.length === 0}<p>Toko ini belum menambahkan produk.</p>{/if}
		</div>
	</section>
</main>

<SiteFooter />

<style>
	.store-page {
		max-width: 1062px;
		min-height: 900px;
		margin: 0 auto;
		padding: 28px 0 90px;
	}

	.back-link {
		color: #999;
		font-size: 13px;
		text-decoration: none;
	}

	.store-hero {
		min-height: 270px;
		display: flex;
		align-items: center;
		gap: 30px;
		margin-top: 30px;
		padding: 44px;
		border-radius: 12px;
		background: linear-gradient(110deg, #f7f4ed, #eaf1f5);
	}

	.store-avatar {
		width: 150px;
		height: 150px;
		display: grid;
		flex: 0 0 auto;
		place-items: center;
		border: 6px solid white;
		border-radius: 50%;
		color: white;
		background: var(--dark-blue);
		font:
			42px 'Playfair Display',
			serif;
		box-shadow: 0 4px 20px rgba(34, 28, 20, 0.1);
	}

	.eyebrow {
		margin: 0 0 8px;
		color: var(--gold);
		font-size: 11px;
		letter-spacing: 0.12em;
	}

	h1,
	h2 {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-weight: 400;
	}

	h1 {
		font-size: 42px;
	}

	.store-info > p:not(.eyebrow) {
		margin: 8px 0 18px;
		color: #666;
		font-size: 13px;
	}

	.store-info > a,
	.section-title > a {
		color: var(--primary);
		font-size: 13px;
	}

	.store-about {
		max-width: 640px;
		margin: 56px 0;
	}

	.store-about h2,
	.section-title h2 {
		font-size: 28px;
	}

	.store-about p {
		color: #555;
		font-size: 13px;
		line-height: 1.8;
	}

	.store-about .location {
		color: #888;
	}

	.section-title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 24px;
	}

	.section-title p {
		margin: 4px 0 0;
		color: #888;
		font-size: 12px;
	}

	.store-products {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 16px;
	}

	.store-products a {
		display: grid;
		gap: 9px;
		color: inherit;
		font-size: 12px;
		text-decoration: none;
	}

	.store-products img {
		width: 100%;
		aspect-ratio: 200 / 252;
		object-fit: cover;
		background: #f3f3f3;
	}

	.store-products span {
		color: #777;
	}

	@media (max-width: 1100px) {
		.store-page {
			max-width: calc(100% - 48px);
		}
	}

	@media (max-width: 720px) {
		.store-page {
			max-width: calc(100% - 40px);
		}

		.store-hero {
			align-items: flex-start;
			flex-direction: column;
			padding: 28px;
		}

		.store-avatar {
			width: 100px;
			height: 100px;
			font-size: 32px;
		}

		h1 {
			font-size: 34px;
		}

		.store-products {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
