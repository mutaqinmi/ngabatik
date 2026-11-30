<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Masuk Mitra | NgaBatik</title>
</svelte:head>

<main class="login-page">
	<div class="login-art" aria-hidden="true">
		<img src="/assets/figma/ribbon.png" alt="" />
		<div class="login-art-copy">
			<span>NgaBatik</span>
			<p>Merawat warisan, menghubungkan karya.</p>
		</div>
	</div>
	<section class="login-panel">
		<a class="brand" href={resolve('/')}><span>Nga</span><strong>Batik</strong></a>
		<a class="back-link" href={resolve('/')}>← Kembali ke Beranda</a>
		<div class="login-copy">
			<h1>Selamat Datang, Kembali!</h1>
			<p>Masuk untuk melanjutkan aktivitas bisnis Anda.</p>
		</div>

		<form method="POST">
			<label for="email">E-mail</label>
			<input
				id="email"
				type="email"
				name="email"
				value={form?.email ?? ''}
				placeholder="rumahbatik@gmail.com"
				required
			/>
			<label for="password">Kata Sandi</label>
			<input id="password" type="password" name="password" placeholder="Kata sandi" required />
			<div class="form-options">
				<label class="remember"><input name="remember" type="checkbox" /> Ingat Saya</label>
				<a href="mailto:mitra@ngabatik.id">Lupa Kata Sandi?</a>
			</div>
			<button class="submit-button" type="submit">Masuk</button>
			{#if form?.message}
				<p class="feedback" role="alert">{form.message}</p>
			{/if}
		</form>
		<p class="signup">
			Belum punya akun?
			<a href={resolve('/partner/register')}>Daftar di sini.</a>
		</p>
	</section>
</main>

<style>
	.login-page {
		min-height: 100vh;
		display: grid;
		grid-template-columns: 1fr 1fr;
		background: white;
	}

	.login-art {
		position: relative;
		display: grid;
		place-items: center;
		overflow: hidden;
		background: var(--dark-blue);
	}

	.login-art::after {
		position: absolute;
		inset: 0;
		content: '';
		background: linear-gradient(135deg, rgba(20, 33, 54, 0.1), rgba(20, 33, 54, 0.55));
	}

	.login-art img {
		position: absolute;
		width: 160%;
		max-width: none;
		opacity: 0.9;
	}

	.login-art-copy {
		position: relative;
		z-index: 1;
		color: white;
		text-align: center;
	}

	.login-art-copy span {
		font-family: 'Italiana', serif;
		font-size: clamp(42px, 5vw, 72px);
	}

	.login-art-copy p {
		font-size: 14px;
	}

	.login-panel {
		width: min(100% - 48px, 413px);
		align-self: center;
		justify-self: center;
	}

	.brand {
		display: inline-block;
		margin-bottom: 48px;
		color: var(--dark);
		font:
			32px 'Italiana',
			serif;
		text-decoration: none;
	}

	.brand strong {
		color: var(--gold);
		font-weight: 400;
	}

	.back-link {
		display: block;
		margin-bottom: 64px;
		color: #999;
		font-size: 12px;
		text-decoration: none;
	}

	h1 {
		margin: 0;
		font:
			32px 'Playfair Display',
			serif;
	}

	.login-copy p {
		margin: 10px 0 42px;
		color: #666;
		font-size: 13px;
	}

	form {
		display: grid;
		gap: 12px;
	}

	form > label {
		margin-top: 8px;
		font-size: 13px;
	}

	form > input {
		height: 44px;
		padding: 0 14px;
		border: 1px solid #ddd;
		border-radius: 5px;
		font:
			13px 'Poppins',
			sans-serif;
	}

	.form-options {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin: 4px 0 10px;
		font-size: 12px;
	}

	.form-options a,
	.signup a {
		color: var(--primary);
		text-decoration: none;
	}

	.remember {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.submit-button {
		height: 42px;
		border: 0;
		border-radius: 5px;
		color: white;
		background: var(--blue);
		font:
			500 14px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.feedback {
		margin: 4px 0 0;
		color: #8a4c24;
		font-size: 12px;
	}

	.signup {
		margin-top: 24px;
		font-size: 12px;
		text-align: center;
	}

	@media (max-width: 720px) {
		.login-page {
			grid-template-columns: 1fr;
		}

		.login-art {
			min-height: 190px;
		}

		.login-art img {
			width: 100%;
		}

		.login-panel {
			padding: 40px 0;
		}

		.brand {
			margin-bottom: 32px;
		}

		.back-link {
			margin-bottom: 38px;
		}
	}
</style>
