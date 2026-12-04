<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { resolve } from '$app/paths';
	import { formatPrice } from '../../../lib/data/products';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let selectedSize = $state('');
	let selectedColor = $state('');
	const activeColor = $derived(selectedColor || data.product.color);
	const recommendations = $derived(data.recommendations);
	const storeInitials = $derived(
		data.product.store.name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((part) => part[0])
			.join('')
			.toUpperCase()
	);
</script>

<svelte:head>
	<title>{data.product.name} | NgaBatik</title>
	<meta name="description" content={data.product.description} />
</svelte:head>

<SiteHeader activePage="products" />

<main class="detail-page">
	<a class="back-link" href={resolve('/products')}>← Kembali ke Galeri</a>

	<div class="detail-layout">
		<div class="product-gallery">
			<div class="main-image">
				<img src={data.product.image} alt={data.product.name} />
			</div>
			<div class="thumbnails" aria-label="Galeri produk">
				{#each [data.product.image, ...recommendations
						.slice(0, 3)
						.map((product) => product.image)] as image, index (image)}
					<button
						class:current={index === 0}
						type="button"
						aria-label={`Tampilkan foto ${index + 1}`}
						onclick={() => {
							if (index > 0) {
								const chosen = recommendations[index - 1];
								if (chosen) window.location.href = `/products/${chosen.id}`;
							}
						}}
					>
						<img src={image} alt="" />
					</button>
				{/each}
			</div>
		</div>

		<section class="product-info">
			<h1>{data.product.name}</h1>
			<p class="category"><span aria-hidden="true">◇</span>{data.product.category}</p>
			<div class="description">
				<h2>Deskripsi</h2>
				<p>{data.product.description}</p>
			</div>

			<div class="attributes">
				<div>
					<h2>Batik</h2>
					<p>{data.product.pattern}</p>
				</div>
				<div>
					<h2>Ukuran</h2>
					<div class="size-options">
						{#each data.product.sizes as size (size)}
							<button
								class:selected={selectedSize === size}
								type="button"
								aria-pressed={selectedSize === size}
								onclick={() => (selectedSize = size)}
							>
								{size}
							</button>
						{/each}
					</div>
				</div>
			</div>

			<div class="color-picker">
				<h2>Warna</h2>
				<div>
					<button
						class="color-swatch blue"
						class:selected={activeColor === 'blue'}
						type="button"
						aria-label="Biru"
						aria-pressed={activeColor === 'blue'}
						onclick={() => (selectedColor = 'blue')}
					>
						{#if activeColor === 'blue'}✓{/if}
					</button>
					<button
						class="color-swatch green"
						class:selected={activeColor === 'green'}
						type="button"
						aria-label="Hijau"
						aria-pressed={activeColor === 'green'}
						onclick={() => (selectedColor = 'green')}
					>
						{#if activeColor === 'green'}✓{/if}
					</button>
				</div>
			</div>

			<div class="price">
				<h2>Harga</h2>
				<p>{formatPrice(data.product.price)}</p>
			</div>

			<div class="actions">
				<form method="GET" action={resolve('/orders/new')}>
					<input type="hidden" name="productId" value={data.product.id} />
					<input type="hidden" name="size" value={selectedSize} />
					<input type="hidden" name="color" value={activeColor} />
					<button class="button" type="submit">Hubungi Mitra</button>
				</form>
				<a class="outline-button" href="#profil-toko">Profil Toko</a>
			</div>
		</section>
	</div>

	<section class="store-profile" id="profil-toko">
		<div class="store-avatar">{storeInitials}</div>
		<div>
			<h2>Profil Toko</h2>
			<p class="store-name">{data.product.store.name}</p>
			<p>{data.product.store.address || 'Pengrajin Batik Tasikmalaya'}</p>
		</div>
		<a href={resolve('/stores/[id]', { id: data.product.store.slug })}>Lihat Toko</a>
	</section>

	<section class="recommendations">
		<h2>Mungkin Anda Suka</h2>
		<div class="recommendation-grid">
			{#each recommendations as product (product.id)}
				<a class="recommendation-card" href={resolve('/products/[id]', { id: product.id })}>
					<img src={product.image} alt={product.name} />
					<p>{product.name}</p>
					<small>{formatPrice(product.price)}</small>
				</a>
			{/each}
		</div>
	</section>
</main>

<SiteFooter />

<style>
	.detail-page {
		max-width: 1060px;
		margin: 0 auto;
		padding: 30px 0 96px;
	}

	.back-link {
		display: inline-block;
		margin-bottom: 30px;
		color: #999;
		font-size: 13px;
	}

	.detail-layout {
		display: grid;
		grid-template-columns: minmax(0, 632px) minmax(340px, 1fr);
		gap: 32px;
	}

	.main-image {
		height: 455px;
		display: grid;
		place-items: center;
		overflow: hidden;
		background: #f3f3f3;
	}

	.main-image img {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	.thumbnails {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 12px;
		margin-top: 12px;
	}

	.thumbnails button {
		height: 84px;
		overflow: hidden;
		padding: 0;
		border: 1px solid transparent;
		background: #f3f3f3;
		cursor: pointer;
	}

	.thumbnails button.current {
		border-color: var(--gold);
	}

	.thumbnails img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.product-info h1,
	.product-info h2,
	.store-profile h2,
	.recommendations h2 {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-weight: 400;
	}

	.product-info h1 {
		margin-bottom: 10px;
		font-size: 34px;
		line-height: 1.2;
	}

	.category {
		display: flex;
		align-items: center;
		gap: 10px;
		margin: 0 0 36px;
		color: var(--gold);
		font-size: 13px;
	}

	.description h2,
	.attributes h2,
	.color-picker h2,
	.price h2 {
		margin-bottom: 14px;
		color: #aaa;
		font-size: 18px;
	}

	.description p,
	.attributes p {
		margin: 0;
		font-size: 12px;
		line-height: 1.7;
	}

	.attributes {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 20px;
		margin-top: 30px;
	}

	.size-options {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
	}

	.size-options button {
		padding: 0;
		border: 0;
		background: transparent;
		font:
			12px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.size-options button + button::before {
		padding-right: 4px;
		content: '/';
		color: #aaa;
	}

	.size-options button.selected {
		color: var(--primary);
		font-weight: 500;
	}

	.color-picker {
		margin-top: 22px;
	}

	.color-picker > div {
		display: flex;
		gap: 10px;
	}

	.color-swatch {
		width: 32px;
		height: 32px;
		border: 2px solid white;
		color: white;
		cursor: pointer;
	}

	.color-swatch.blue {
		background: var(--blue);
	}

	.color-swatch.green {
		background: #9c40b6;
	}

	.color-swatch.selected {
		outline: 1px solid var(--dark);
	}

	.price {
		margin-top: 30px;
		padding-top: 30px;
		border-top: 1px solid #e5e5e5;
	}

	.price p {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-size: 42px;
	}

	.actions {
		display: flex;
		gap: 12px;
		margin-top: 24px;
	}

	.actions form {
		margin: 0;
	}

	.button,
	.outline-button {
		min-height: 40px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0 18px;
		border: 1px solid var(--blue);
		border-radius: 5px;
		font:
			13px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.button {
		color: white;
		background: var(--blue);
	}

	.outline-button {
		color: var(--dark);
		background: white;
	}

	.store-profile {
		max-width: 357px;
		display: flex;
		align-items: center;
		gap: 16px;
		margin: 44px 0 0 auto;
		padding: 18px;
		border: 1px solid #eee;
		border-radius: 10px;
	}

	.store-avatar {
		width: 56px;
		height: 56px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		color: white;
		background: var(--dark-blue);
		font-family: 'Playfair Display', serif;
	}

	.store-profile h2 {
		font-size: 16px;
	}

	.store-profile p {
		margin: 4px 0 0;
		color: #777;
		font-size: 11px;
	}

	.store-profile .store-name {
		color: var(--dark);
		font-size: 13px;
	}

	.store-profile > a {
		margin-left: auto;
		color: var(--primary);
		font-size: 11px;
		white-space: nowrap;
	}

	.recommendations {
		margin-top: 70px;
	}

	.recommendations h2 {
		margin-bottom: 24px;
		font-size: 28px;
	}

	.recommendation-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 16px;
	}

	.recommendation-card {
		color: inherit;
		text-decoration: none;
	}

	.recommendation-card img {
		width: 100%;
		aspect-ratio: 200 / 252;
		object-fit: cover;
		background: #f3f3f3;
	}

	.recommendation-card p {
		margin: 10px 0 4px;
		font-size: 12px;
	}

	.recommendation-card small {
		color: #666;
	}

	@media (max-width: 1100px) {
		.detail-page {
			max-width: calc(100% - 48px);
		}

		.detail-layout {
			grid-template-columns: minmax(0, 1fr) minmax(300px, 0.8fr);
			gap: 24px;
		}
	}

	@media (max-width: 720px) {
		.detail-page {
			max-width: calc(100% - 40px);
			padding-top: 20px;
		}

		.detail-layout {
			grid-template-columns: 1fr;
		}

		.main-image {
			height: auto;
			aspect-ratio: 1 / 1;
		}

		.product-info h1 {
			font-size: 28px;
		}

		.recommendation-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 12px;
		}
	}
</style>
