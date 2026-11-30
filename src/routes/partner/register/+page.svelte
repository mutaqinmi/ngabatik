<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Daftar Mitra | NgaBatik</title>
</svelte:head>

<main class="register-page">
	<a class="brand" href={resolve('/')}><span>Nga</span><strong>Batik</strong></a>
	<a class="back-link" href={resolve('/partner/login')}>← Sudah punya akun? Masuk</a>
	<section>
		<div class="register-heading">
			<p class="eyebrow">RUANG MITRA</p>
			<h1>Mulai bersama NgaBatik.</h1>
			<p>Buat akun untuk memajang dan mengelola produk batik Anda.</p>
		</div>
		<form method="POST">
			<label>
				Nama Mitra<input name="name" value={form?.name ?? ''} autocomplete="name" required />
			</label>
			<label>
				Email<input
					name="email"
					type="email"
					value={form?.email ?? ''}
					autocomplete="email"
					required
				/>
			</label>
			<label>
				Kata Sandi<input
					name="password"
					type="password"
					minlength="10"
					autocomplete="new-password"
					required
				/>
			</label>
			<label>Nama Toko<input name="storeName" value={form?.storeName ?? ''} required /></label>
			<label>Alamat Toko<input name="address" autocomplete="street-address" /></label>
			<label>Nomor Kontak<input name="phone" type="tel" autocomplete="tel" /></label>
			{#if form?.message}<p class="feedback" role="alert">{form.message}</p>{/if}
			<button type="submit">Buat Akun Mitra</button>
		</form>
	</section>
</main>

<style>
	.register-page {
		width: min(520px, calc(100% - 40px));
		margin: 0 auto;
		padding: 42px 0 64px;
	}

	.brand {
		color: var(--dark-blue);
		font:
			28px 'Playfair Display',
			serif;
		text-decoration: none;
	}

	.brand strong {
		color: var(--gold);
		font-weight: 400;
	}

	.back-link {
		display: block;
		margin-top: 30px;
		color: #777;
		font-size: 12px;
		text-decoration: none;
	}

	.register-heading {
		margin: 38px 0 24px;
	}

	.eyebrow {
		color: var(--gold);
		font-size: 11px;
		letter-spacing: 0.13em;
	}

	h1 {
		margin: 8px 0;
		font:
			36px 'Playfair Display',
			serif;
	}

	.register-heading > p:last-child {
		color: #777;
		font-size: 13px;
	}

	form {
		display: grid;
		gap: 15px;
	}

	label {
		display: grid;
		gap: 7px;
		font-size: 12px;
	}

	input {
		min-height: 44px;
		padding: 0 12px;
		border: 1px solid #ddd;
		border-radius: 4px;
		font:
			13px 'Poppins',
			sans-serif;
	}

	button {
		min-height: 46px;
		border: 0;
		border-radius: 4px;
		color: white;
		background: var(--primary);
		font:
			500 13px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.feedback {
		margin: 0;
		color: #a4382e;
		font-size: 12px;
	}
</style>
