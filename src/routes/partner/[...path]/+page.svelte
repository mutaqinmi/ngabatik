<script lang="ts">
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import House from '@lucide/svelte/icons/house';
	import ImagePlus from '@lucide/svelte/icons/image-plus';
	import Pencil from '@lucide/svelte/icons/pencil';
	import Plus from '@lucide/svelte/icons/plus';
	import Save from '@lucide/svelte/icons/save';
	import Search from '@lucide/svelte/icons/search';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import { resolve } from '$app/paths';
	import PartnerNav from '#lib/components/PartnerNav.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { formatPrice } from '../../../lib/data/products';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let query = $state('');
	let path = $derived(data.path);
	let pageType = $derived(
		path === 'products'
			? 'products'
			: path === 'catalog'
				? 'catalog'
				: path === 'catalog/new'
					? 'catalog-form'
					: path.startsWith('catalog/edit/')
						? 'catalog-edit'
						: path.startsWith('catalog/')
							? 'catalog-detail'
							: path === 'products/new'
								? 'product-form'
								: path.startsWith('products/')
									? 'product-edit'
									: 'store'
	);
	let activeNav: 'products' | 'catalog' | 'store' = $derived(
		path.startsWith('catalog') ? 'catalog' : path === 'store' ? 'store' : 'products'
	);
	let pageTitle = $derived(
		pageType === 'products'
			? `Kelola Produk · ${data.store.name}`
			: pageType === 'catalog'
				? 'Kelola Katalog'
				: pageType === 'catalog-detail' || pageType === 'catalog-edit'
					? (data.activeCatalog?.name ?? 'Katalog')
					: pageType === 'catalog-form'
						? 'Buat Katalog'
						: pageType === 'product-form'
							? 'Tambah Produk'
							: pageType === 'product-edit'
								? (data.editingProduct?.name ?? 'Edit Produk')
								: 'Profil Toko'
	);
	let filteredProducts = $derived(
		data.products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))
	);
	let catalogProducts = $derived(
		filteredProducts.filter((product) => product.catalog?.slug === data.activeCatalog?.slug)
	);
	let filteredCatalogs = $derived(
		data.catalogs.filter((catalog) => catalog.name.toLowerCase().includes(query.toLowerCase()))
	);
</script>

<svelte:head>
	<title>{pageTitle} | NgaBatik Mitra</title>
</svelte:head>

<SiteHeader activePage="products" />
<PartnerNav active={activeNav} />

<main class="partner-page">
	<div class="breadcrumb">
		<a href={resolve('/')} aria-label="Beranda">
			<House size={15} strokeWidth={1.8} aria-hidden="true" />
		</a>
		<ChevronRight size={14} strokeWidth={1.8} aria-hidden="true" />
		{pageTitle}
	</div>

	{#if pageType === 'products'}
		<div class="heading-row">
			<h1>Selamat Datang, <em>{data.store.name}.</em></h1>
		</div>
		<div class="toolbar">
			<div class="search">
				<Search size={18} strokeWidth={1.8} aria-hidden="true" />
				<input bind:value={query} aria-label="Telusuri produk" placeholder="Telusuri Produk ..." />
			</div>
			<a class="action-button" href={resolve('/partner/[...path]', { path: 'products/new' })}>
				<Plus size={16} strokeWidth={1.8} aria-hidden="true" />Tambah Produk
			</a>
		</div>
		<h2 class="count-title">Semua Produk <span>({data.products.length})</span></h2>
		<div class="partner-products">
			{#each filteredProducts as product (product.id)}
				<a
					class="managed-product"
					href={resolve('/partner/[...path]', { path: `products/${product.id}` })}
				>
					<img src={product.image} alt={product.name} />
					<strong>{product.name}</strong>
					<span>{formatPrice(product.price)}</span>
				</a>
			{/each}
			{#if filteredProducts.length === 0}<p class="muted">Belum ada produk yang cocok.</p>{/if}
		</div>
	{:else if pageType === 'catalog'}
		<div class="heading-row"><h1>Kelola Katalog</h1></div>
		<div class="toolbar">
			<div class="search">
				<Search size={18} strokeWidth={1.8} aria-hidden="true" />
				<input
					bind:value={query}
					aria-label="Telusuri katalog"
					placeholder="Telusuri Katalog ..."
				/>
			</div>
			<a class="action-button" href={resolve('/partner/[...path]', { path: 'catalog/new' })}>
				<Plus size={16} strokeWidth={1.8} aria-hidden="true" />Buat Katalog
			</a>
		</div>
		<div class="catalog-list">
			{#each filteredCatalogs as catalog (catalog.id)}
				<a href={resolve('/partner/[...path]', { path: `catalog/${catalog.slug}` })}>
					<img
						src={data.products.find((product) => product.catalog?.id === catalog.id)?.image ??
							'/assets/figma/product-1.png'}
						alt=""
					/>
					<strong>{catalog.name}</strong>
					<span>{catalog.productCount} produk</span>
				</a>
			{/each}
			{#if filteredCatalogs.length === 0}<p class="muted">Belum ada katalog.</p>{/if}
		</div>
	{:else if pageType === 'catalog-detail'}
		<div class="heading-row">
			<div>
				<h1>{data.activeCatalog?.name}</h1>
				<p class="muted">Katalog · {catalogProducts.length} produk</p>
			</div>
			<a
				class="action-button"
				href={resolve('/partner/[...path]', {
					path: `catalog/edit/${data.activeCatalog?.slug}`
				})}
			>
				<Pencil size={14} strokeWidth={1.8} aria-hidden="true" />Edit Katalog
			</a>
		</div>
		<div class="toolbar">
			<div class="search">
				<Search size={18} strokeWidth={1.8} aria-hidden="true" />
				<input
					bind:value={query}
					aria-label="Telusuri produk katalog"
					placeholder="Telusuri Produk ..."
				/>
			</div>
			<a class="action-button" href={resolve('/partner/[...path]', { path: 'products/new' })}>
				<Plus size={16} strokeWidth={1.8} aria-hidden="true" />Tambah Produk
			</a>
		</div>
		<div class="partner-products">
			{#each catalogProducts as product (product.id)}
				<a
					class="managed-product"
					href={resolve('/partner/[...path]', { path: `products/${product.id}` })}
				>
					<img src={product.image} alt={product.name} />
					<strong>{product.name}</strong>
					<span>{formatPrice(product.price)}</span>
				</a>
			{/each}
			{#if catalogProducts.length === 0}<p class="muted">Belum ada produk di katalog ini.</p>{/if}
		</div>
	{:else if pageType === 'catalog-form' || pageType === 'catalog-edit'}
		<div class="heading-row">
			<h1>{pageType === 'catalog-edit' ? 'Edit Katalog' : 'Buat Katalog'}</h1>
			<button class="action-button" type="submit" form="catalog-form">
				<Save size={16} strokeWidth={1.8} aria-hidden="true" />Simpan
			</button>
		</div>
		<form
			id="catalog-form"
			class="edit-form"
			method="POST"
			action={pageType === 'catalog-edit' ? '?/updateCatalog' : '?/createCatalog'}
		>
			<section>
				<h2>Informasi Katalog</h2>
				<label>
					Nama Katalog
					<input
						name="name"
						value={data.activeCatalog?.name ?? ''}
						required
						placeholder="Contoh: Batik Pria"
					/>
				</label>
				<label>
					Deskripsi
					<textarea name="description" rows="4" placeholder="Jelaskan koleksi pada katalog ini"
						>{data.activeCatalog?.description ?? ''}</textarea
					>
				</label>
			</section>
		</form>
	{:else if pageType === 'product-form' || pageType === 'product-edit'}
		<div class="heading-row">
			<h1>{pageType === 'product-edit' ? 'Edit Produk' : 'Tambah Produk'}</h1>
			<button class="action-button" type="submit" form="product-form">
				<Save size={16} strokeWidth={1.8} aria-hidden="true" />Simpan
			</button>
		</div>
		<form
			id="product-form"
			class="edit-form product-form"
			method="POST"
			enctype="multipart/form-data"
			action={pageType === 'product-edit' ? '?/updateProduct' : '?/createProduct'}
		>
			<section>
				<h2>Informasi Produk</h2>
				{#if data.editingProduct}<input
						type="hidden"
						name="id"
						value={data.editingProduct.id}
					/>{/if}
				<label>
					Nama Produk
					<input
						name="name"
						value={data.editingProduct?.name ?? ''}
						required
						placeholder="Batik Tasik"
					/>
				</label>
				<div class="form-columns">
					<label>
						Katalog
						<select name="catalogId">
							<option value="">Tanpa katalog</option>
							{#each data.catalogs as catalog (catalog.id)}
								<option
									value={catalog.id}
									selected={data.editingProduct?.catalog?.id === catalog.id}
								>
									{catalog.name}
								</option>
							{/each}
						</select>
					</label>
					{#if pageType === 'product-edit'}
						<label>
							Kategori
							<select name="category">
								{#each ['Batik Pria', 'Batik Wanita', 'Aksesori'] as category (category)}
									<option value={category} selected={data.editingProduct?.category === category}>
										{category}
									</option>
								{/each}
							</select>
						</label>
					{/if}
					<label>
						Harga
						<input
							name="price"
							type="number"
							min="1"
							max="2000000000"
							value={data.editingProduct?.price ?? ''}
							placeholder="650000"
							required
						/>
					</label>
					{#if pageType === 'product-edit'}
						<label>
							Warna
							<select name="color">
								<option value="blue" selected={data.editingProduct?.color !== 'green'}>Biru</option>
								<option value="green" selected={data.editingProduct?.color === 'green'}>
									Hijau
								</option>
							</select>
						</label>
					{/if}
				</div>
				<label>
					Motif
					<input
						name="pattern"
						value={data.editingProduct?.pattern ?? ''}
						placeholder="Batik Kawung"
					/>
				</label>
				<label>
					Deskripsi Produk
					<textarea name="description" rows="4" placeholder="Ceritakan detail produk batik"
						>{data.editingProduct?.description ?? ''}</textarea
					>
				</label>
				<fieldset class="size-fields">
					<legend>Ukuran tersedia</legend>
					<div>
						{#each ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as size (size)}
							<label>
								<input
									name="sizes"
									type="checkbox"
									value={size}
									checked={data.editingProduct
										? data.editingProduct.sizes.includes(size)
										: ['S', 'M', 'L', 'XL', 'XXL'].includes(size)}
								/>
								{size}
							</label>
						{/each}
					</div>
				</fieldset>
			</section>
			<section class="product-photo-section">
				<h2>Foto Produk</h2>
				<label class="image-upload">
					<ImagePlus size={32} strokeWidth={1.5} aria-hidden="true" />
					<span class="image-upload-title">
						{pageType === 'product-form' ? 'Pilih foto produk' : 'Ganti foto produk'}
					</span>
					<span class="image-upload-hint">JPG, PNG, atau WebP · Maksimal 5 MB</span>
					<input
						name="image"
						type="file"
						accept="image/jpeg,image/png,image/webp"
						required={pageType === 'product-form'}
						aria-label={pageType === 'product-form'
							? 'Pilih foto produk'
							: 'Pilih foto produk pengganti'}
					/>
				</label>
				{#if pageType === 'product-edit' && data.editingProduct}
					<img
						class="product-image-preview"
						src={data.editingProduct.image}
						alt={`Foto ${data.editingProduct.name}`}
					/>
					<p class="muted">Biarkan kosong untuk tetap menggunakan foto saat ini.</p>
				{/if}
			</section>
		</form>
		{#if pageType === 'product-edit'}
			<form
				method="POST"
				action="?/deleteProduct"
				onsubmit={(event) => {
					if (!confirm('Hapus produk ini? Tindakan ini tidak dapat dibatalkan.'))
						event.preventDefault();
				}}
			>
				<input type="hidden" name="id" value={data.editingProduct?.id} />
				<button class="delete-button" type="submit">
					<Trash2 size={15} strokeWidth={1.8} aria-hidden="true" />Hapus Produk
				</button>
			</form>
		{/if}
	{:else}
		<div class="heading-row">
			<h1>Profil Toko</h1>
			<button class="action-button" type="submit" form="store-form">
				<Save size={16} strokeWidth={1.8} aria-hidden="true" />Simpan
			</button>
		</div>
		<form id="store-form" class="edit-form store-form" method="POST" action="?/updateStore">
			<section>
				<h2>Informasi Toko</h2>
				<label>Nama Toko<input name="name" value={data.store.name} required /></label>
				<label>
					Deskripsi Toko
					<textarea name="description" rows="4">{data.store.description}</textarea>
				</label>
				<label>Alamat<input name="address" value={data.store.address} /></label>
				<label>Kontak<input name="phone" type="tel" value={data.store.phone} /></label>
			</section>
			<section class="store-preview">
				<img src="/assets/figma/logo-unsil.png" alt="Foto profil toko" />
				<h2>{data.store.name}</h2>
				<p class="muted">{data.store.description}</p>
			</section>
		</form>
	{/if}

	{#if form?.message}<p class="feedback" role="status">{form.message}</p>{/if}
</main>

<SiteFooter />

<style>
	.partner-page {
		max-width: 1062px;
		min-height: 620px;
		margin: 0 auto;
		padding: 24px 0 80px;
	}

	.breadcrumb {
		display: flex;
		gap: 12px;
		margin-bottom: 18px;
		color: #aaa;
		font-size: 12px;
	}

	.breadcrumb a {
		color: inherit;
		text-decoration: none;
	}

	.heading-row,
	.toolbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 18px;
	}

	h1,
	.count-title {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-weight: 400;
	}

	h1 {
		font-size: clamp(28px, 2.4vw, 32px);
		line-height: 1.2;
	}

	h1 em {
		color: var(--gold);
		font-style: normal;
	}

	.toolbar {
		margin: 28px 0 18px;
	}

	.search {
		width: min(100%, 333px);
		height: 38px;
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 0 10px;
		border: 1px solid #c8c8c8;
		border-radius: 5px;
	}

	.search :global(svg) {
		flex: 0 0 auto;
		color: var(--gray);
	}

	.search input {
		min-width: 0;
		flex: 1;
		border: 0;
		outline: 0;
		font:
			12px 'Poppins',
			sans-serif;
	}

	.action-button {
		min-height: 36px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 0 18px;
		border: 0;
		border-radius: 5px;
		color: white;
		background: var(--dark-blue);
		font:
			500 13px 'Poppins',
			sans-serif;
		text-decoration: none;
		cursor: pointer;
	}

	.count-title {
		margin: 14px 0;
		font-size: 25px;
	}

	.count-title span,
	.muted {
		color: #aaa;
	}

	.partner-products {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 14px;
	}

	.managed-product {
		display: grid;
		gap: 8px;
		color: inherit;
		font-size: 12px;
		text-decoration: none;
	}

	.managed-product img {
		width: 100%;
		aspect-ratio: 200 / 252;
		object-fit: cover;
		background: #f3f3f3;
	}

	.managed-product span {
		color: #777;
	}

	.catalog-list {
		margin-top: 24px;
	}

	.catalog-list a {
		width: 200px;
		display: grid;
		gap: 8px;
		color: inherit;
		text-decoration: none;
	}

	.catalog-list img {
		width: 200px;
		height: 135px;
		border-radius: 8px;
		object-fit: cover;
		background: #f3f3f3;
	}

	.catalog-list strong {
		font:
			24px 'Playfair Display',
			serif;
	}

	.catalog-list span {
		color: #aaa;
		font-size: 11px;
	}

	.edit-form {
		display: grid;
		grid-template-columns: 1.3fr 0.9fr;
		gap: 48px;
		margin-top: 28px;
	}

	.product-form {
		grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.85fr);
		gap: 32px;
	}

	.edit-form section {
		display: grid;
		align-content: start;
		gap: 20px;
		padding: 24px;
		border: 1px solid rgba(34, 28, 20, 0.14);
		border-radius: 8px;
		background: white;
	}

	.edit-form h2,
	.store-preview h2 {
		margin: 0;
		font:
			20px 'Playfair Display',
			serif;
		line-height: 1.3;
	}

	.edit-form label {
		display: grid;
		gap: 8px;
		font-size: 13px;
		font-weight: 500;
	}

	.edit-form input,
	.edit-form textarea,
	.edit-form select {
		width: 100%;
		min-height: 44px;
		padding: 10px;
		border: 1px solid rgba(34, 28, 20, 0.2);
		border-radius: 5px;
		background: white;
		font:
			14px 'Poppins',
			sans-serif;
	}

	.edit-form input:focus-visible,
	.edit-form textarea:focus-visible,
	.edit-form select:focus-visible {
		border-color: var(--dark-blue);
		outline: 2px solid rgba(58, 88, 138, 0.2);
		outline-offset: 1px;
	}

	.edit-form textarea {
		min-height: 112px;
		resize: vertical;
	}

	.image-upload {
		min-height: 210px;
		align-content: center;
		justify-items: center;
		gap: 10px !important;
		padding: 20px;
		border: 1px dashed var(--blue);
		border-radius: 8px;
		background: rgba(251, 241, 214, 0.38);
		color: var(--dark);
		text-align: center;
	}

	.image-upload > :global(svg) {
		color: var(--dark-blue);
	}

	.image-upload-title {
		font-size: 14px;
		font-weight: 500;
	}

	.image-upload-hint,
	.product-photo-section .muted {
		color: rgba(34, 28, 20, 0.62);
		font-size: 12px;
		font-weight: 400;
		line-height: 1.5;
	}

	.image-upload input[type='file'] {
		min-height: 40px;
		padding: 6px;
		border-color: rgba(34, 28, 20, 0.14);
		background: white;
		font-size: 12px;
		font-weight: 400;
	}

	.image-upload input[type='file']::file-selector-button {
		margin-right: 10px;
		padding: 8px 12px;
		border: 0;
		border-radius: 4px;
		color: white;
		background: var(--dark-blue);
		font:
			500 12px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.image-upload:focus-within {
		outline: 2px solid rgba(58, 88, 138, 0.3);
		outline-offset: 2px;
	}

	.product-image-preview {
		width: min(100%, 220px);
		aspect-ratio: 200 / 252;
		border: 1px solid rgba(34, 28, 20, 0.14);
		border-radius: 8px;
		object-fit: cover;
		background: var(--light-gold);
	}

	.form-columns {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}

	.size-fields {
		margin: 0;
		padding: 14px;
		border: 1px solid rgba(34, 28, 20, 0.2);
		border-radius: 5px;
	}

	.size-fields legend {
		padding: 0 6px;
		font-size: 12px;
	}

	.size-fields > div {
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
	}

	.size-fields label {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.size-fields input {
		width: auto;
		min-height: auto;
		padding: 0;
		accent-color: var(--dark-blue);
	}

	.delete-button {
		margin-top: 20px;
		padding: 10px 14px;
		border: 1px solid #bd4d3e;
		border-radius: 5px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: #a4382e;
		background: white;
		font:
			12px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.store-preview {
		justify-items: center;
		text-align: center;
	}

	.store-preview img {
		width: 100px;
		height: 100px;
		border-radius: 50%;
		object-fit: cover;
	}

	.feedback {
		color: #8a4c24;
		font-size: 12px;
	}

	@media (max-width: 1100px) {
		.partner-page {
			max-width: calc(100% - 48px);
		}

		.partner-products {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (max-width: 720px) {
		.partner-page {
			max-width: calc(100% - 40px);
			padding-top: 20px;
		}

		.partner-page .heading-row,
		.partner-page .toolbar {
			align-items: stretch;
			flex-direction: column;
		}

		h1 {
			font-size: 28px;
		}

		.partner-products {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 12px;
		}

		.edit-form {
			grid-template-columns: 1fr;
			gap: 18px;
		}

		.edit-form section {
			padding: 18px;
		}
	}

	@media (max-width: 520px) {
		.form-columns {
			grid-template-columns: 1fr;
		}

		.image-upload {
			min-height: 190px;
			padding: 16px;
		}
	}
</style>
