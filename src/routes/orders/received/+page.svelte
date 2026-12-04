<script lang="ts">
	import { resolve } from '$app/paths';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
</script>

<svelte:head>
	<title>Pesanan Diterima | NgaBatik</title>
</svelte:head>

<SiteHeader activePage="products" />

<main class="received-page">
	<div class="confirmation-mark" aria-hidden="true">✓</div>
	<p class="eyebrow">Pesanan berhasil dikirim</p>
	<h1>Terima kasih telah memesan.</h1>
	<p>
		Mitra akan menghubungi Anda melalui nomor telepon yang diberikan untuk mengonfirmasi pesanan dan
		pembayaran. Pembayaran dilakukan langsung dengan mitra, di luar NgaBatik.
	</p>
	<a href={resolve('/products')}>Kembali ke Galeri</a>
</main>

<SiteFooter />

<style>
	.received-page {
		width: min(620px, calc(100% - 40px));
		min-height: 480px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		margin: 0 auto;
		padding: 64px 0;
		text-align: center;
	}

	.confirmation-mark {
		width: 58px;
		height: 58px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		color: white;
		background: var(--dark-blue);
		font-size: 30px;
	}

	.eyebrow {
		margin: 24px 0 8px;
		color: var(--gold);
		font-size: 13px;
		font-weight: 500;
	}

	h1 {
		margin: 0;
		font:
			32px 'Playfair Display',
			serif;
	}

	p:not(.eyebrow) {
		max-width: 520px;
		color: #666;
		font-size: 14px;
		line-height: 1.8;
	}

	a {
		margin-top: 20px;
		padding: 11px 18px;
		border-radius: 5px;
		color: white;
		background: var(--dark-blue);
		font-size: 13px;
	}
</style>
