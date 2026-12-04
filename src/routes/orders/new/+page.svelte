<script lang="ts">
	import { resolve } from '$app/paths';
	import OrderContactFields from '#lib/components/OrderContactFields.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { formatPrice } from '../../../lib/data/products';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Pemesanan {data.product.name} | NgaBatik</title>
	<meta
		name="description"
		content={`Form pemesanan ${data.product.name} dari ${data.product.store.name}.`}
	/>
</svelte:head>

<SiteHeader activePage="products" />

<main class="order-page">
	<a class="back-link" href={resolve('/products/[id]', { id: data.product.id })}>
		← Kembali ke detail produk
	</a>
	<div class="page-heading">
		<p class="eyebrow">Pemesanan</p>
		<h1>Pesan batik pilihan Anda.</h1>
		<p>Lengkapi detail pesanan dan alamat. Mitra akan menghubungi Anda untuk konfirmasi.</p>
	</div>

	<div class="order-layout">
		<section class="order-card">
			<h2>Informasi pemesan dan pengiriman</h2>
			<form method="POST">
				<input type="hidden" name="productId" value={data.product.id} />
				<div class="variant-fields">
					{#if data.product.sizes.length}
						<label>
							Ukuran
							<select name="size" value={form?.values?.size ?? data.selectedSize} required>
								<option value="" disabled>Pilih ukuran</option>
								{#each data.product.sizes as productSize (productSize)}
									<option value={productSize}>{productSize}</option>
								{/each}
							</select>
						</label>
					{:else}
						<input type="hidden" name="size" value="" />
					{/if}
					<label>
						Warna
						<select name="color" value={form?.values?.color || data.selectedColor} required>
							<option value="blue">Biru</option>
							<option value="green">Hijau</option>
						</select>
					</label>
					<label>
						Jumlah
						<input
							name="quantity"
							type="number"
							min="1"
							max="99"
							value={form?.values?.quantity || '1'}
							required
						/>
					</label>
				</div>
				<OrderContactFields values={form?.values} />
				{#if form?.message}<p class="feedback" role="alert">{form.message}</p>{/if}
				<button type="submit">Kirim Pesanan</button>
				<p class="payment-note">
					Tidak ada pembayaran melalui situs ini. Mitra akan menghubungi Anda untuk membahas
					pembayaran dan pengiriman.
				</p>
			</form>
		</section>

		<aside class="summary-card" aria-label="Ringkasan produk">
			<img src={data.product.image} alt={data.product.name} />
			<div>
				<p class="eyebrow">Produk pilihan</p>
				<h2>{data.product.name}</h2>
				<p>{data.product.store.name}</p>
				<strong>{formatPrice(data.product.price)}</strong>
				<small>Harga satuan · konfirmasi ketersediaan langsung dengan mitra</small>
			</div>
		</aside>
	</div>
</main>

<SiteFooter />

<style>
	.order-page {
		width: min(1060px, calc(100% - 48px));
		min-height: 620px;
		margin: 0 auto;
		padding: 30px 0 90px;
	}

	.back-link {
		color: #777;
		font-size: 13px;
	}

	.page-heading {
		margin: 28px 0 30px;
	}

	.eyebrow {
		margin: 0 0 8px;
		color: var(--gold);
		font-size: 13px;
		font-weight: 500;
	}

	h1,
	h2 {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-weight: 400;
	}

	h1 {
		font-size: clamp(30px, 4vw, 42px);
	}

	.page-heading > p:last-child {
		margin: 10px 0 0;
		color: #666;
		font-size: 14px;
		line-height: 1.7;
	}

	.order-layout {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.75fr);
		align-items: start;
		gap: 24px;
	}

	.order-card,
	.summary-card {
		padding: 24px;
		border: 1px solid rgba(34, 28, 20, 0.14);
		border-radius: 8px;
		background: white;
	}

	.order-card > h2 {
		margin-bottom: 22px;
		font-size: 22px;
	}

	form,
	.variant-fields {
		display: grid;
		gap: 16px;
	}

	.variant-fields {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		margin-bottom: 4px;
	}

	.variant-fields label {
		display: grid;
		gap: 7px;
		font-size: 13px;
		font-weight: 500;
	}

	select,
	input {
		width: 100%;
		min-height: 44px;
		padding: 10px 12px;
		border: 1px solid rgba(34, 28, 20, 0.2);
		border-radius: 5px;
		background: white;
		color: var(--dark);
		font:
			14px 'Poppins',
			sans-serif;
	}

	select:focus-visible,
	input:focus-visible {
		border-color: var(--dark-blue);
		outline: 2px solid rgba(58, 88, 138, 0.2);
		outline-offset: 1px;
	}

	button {
		min-height: 44px;
		border: 0;
		border-radius: 5px;
		color: white;
		background: var(--dark-blue);
		font:
			500 14px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.payment-note {
		margin: -4px 0 0;
		color: #666;
		font-size: 12px;
		line-height: 1.6;
	}

	.feedback {
		margin: 0;
		color: #a4382e;
		font-size: 13px;
	}

	.summary-card {
		display: grid;
		gap: 20px;
	}

	.summary-card img {
		width: 100%;
		max-height: 330px;
		aspect-ratio: 1 / 1;
		border-radius: 5px;
		background: var(--light-gold);
		object-fit: cover;
	}

	.summary-card h2 {
		font-size: 22px;
	}

	.summary-card div > p:not(.eyebrow) {
		margin: 6px 0 14px;
		color: #666;
		font-size: 13px;
	}

	.summary-card strong,
	.summary-card small {
		display: block;
	}

	.summary-card strong {
		font-size: 18px;
	}

	.summary-card small {
		margin-top: 5px;
		color: #777;
		font-size: 11px;
		line-height: 1.6;
	}

	@media (max-width: 760px) {
		.order-layout {
			grid-template-columns: 1fr;
		}

		.summary-card {
			grid-template-columns: minmax(100px, 0.5fr) 1fr;
			align-items: center;
		}
	}

	@media (max-width: 520px) {
		.order-page {
			width: calc(100% - 40px);
			padding-top: 22px;
		}

		.order-card,
		.summary-card {
			padding: 18px;
		}

		.variant-fields {
			grid-template-columns: 1fr;
		}
	}
</style>
