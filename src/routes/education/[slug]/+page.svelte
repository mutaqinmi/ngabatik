<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let immersive = $state(false);
	let selectedAnswer = $state('');
	let museumRotation = $state(0);

	const isDetective = $derived(data.slug === 'detective');
	const isAr = $derived(data.slug === 'ar');
</script>

<svelte:head>
	<title>{data.lesson.title} | NgaBatik</title>
	<meta name="description" content={data.lesson.description} />
</svelte:head>

{#if !immersive}
	<SiteHeader activePage="education" />
{/if}

<main class:immersive class="education-page">
	{#if !immersive}
		<a class="back-link" href={resolve('/')}>← Kembali ke Beranda</a>
		<section class="education-heading">
			<div class="section-mark"></div>
			<p>Edukasi NgaBatik</p>
			<h1>{data.lesson.title}</h1>
			<p>{data.lesson.description}</p>
		</section>
	{/if}

	<section class="experience">
		<img
			class="experience-image"
			class:museum-image={data.slug === 'museum'}
			style:--museum-rotation={`${museumRotation}deg`}
			src={data.lesson.image}
			alt=""
		/>
		<div class="experience-overlay"></div>
		<div class="experience-toolbar">
			{#if !immersive}<span>{data.lesson.title}</span>{/if}
			<div>
				<button
					type="button"
					aria-label="Mode panduan"
					onclick={() => (selectedAnswer = 'Ikuti petunjuk di layar untuk memulai.')}
				>
					◉
				</button>
				<button
					type="button"
					aria-label={immersive ? 'Keluar dari tampilan penuh' : 'Tampilkan layar penuh'}
					onclick={() => (immersive = !immersive)}
				>
					{immersive ? '↙' : '⛶'}
				</button>
			</div>
		</div>

		{#if isAr}
			<div class="experience-center">
				<p>
					{selectedAnswer || 'Arahkan kamera ke kain batik untuk mencoba motif secara virtual.'}
				</p>
				<button
					class="primary-button"
					type="button"
					onclick={() => (selectedAnswer = 'Kamera belum tersedia pada perangkat ini.')}
				>
					Mulai Pengalaman AR
				</button>
			</div>
		{:else if isDetective}
			<div class="detective-panel">
				<p class="eyebrow">TEKA-TEKI MOTIF</p>
				<h2>Motif apa yang sering melambangkan keselarasan?</h2>
				<div class="answer-options">
					{#each ['Kawung', 'Rereng', 'Bunga'] as answer (answer)}
						<button
							class:selected={selectedAnswer === answer}
							type="button"
							onclick={() => (selectedAnswer = answer)}
						>
							{answer}
						</button>
					{/each}
				</div>
				{#if selectedAnswer}
					<p class="answer-feedback" role="status">
						{selectedAnswer === 'Kawung'
							? 'Benar! Kawung sering dimaknai sebagai keselarasan.'
							: 'Belum tepat. Coba pilih motif lainnya.'}
					</p>
				{/if}
			</div>
		{:else}
			<div class="museum-controls">
				<button
					type="button"
					aria-label="Putar ke kiri"
					onclick={() => {
						museumRotation = (museumRotation - 8 + 360) % 360;
						selectedAnswer = 'Tampilan galeri diputar ke kiri.';
					}}
				>
					‹
				</button>
				<button
					type="button"
					aria-label="Putar ke kanan"
					onclick={() => {
						museumRotation = (museumRotation + 8) % 360;
						selectedAnswer = 'Tampilan galeri diputar ke kanan.';
					}}
				>
					›
				</button>
				<p>{selectedAnswer || 'Gunakan kontrol untuk menjelajahi ruang pamer.'}</p>
			</div>
		{/if}
	</section>

	{#if !immersive}
		<section class="education-more">
			<h2>Jelajahi pengalaman lainnya</h2>
			<div>
				<a href={resolve('/education/[slug]', { slug: 'ar' })}>
					Batik AR <span>Kenali motif secara virtual</span>
				</a>
				<a href={resolve('/education/[slug]', { slug: 'museum' })}>
					Museum 3D <span>Jelajahi ruang pamer</span>
				</a>
				<a href={resolve('/education/[slug]', { slug: 'detective' })}>
					Detektif Batik <span>Uji pengetahuan motif</span>
				</a>
			</div>
		</section>
	{/if}
</main>

{#if !immersive}
	<SiteFooter />
{/if}

<style>
	.education-page {
		max-width: 1062px;
		min-height: 750px;
		margin: 0 auto;
		padding: 24px 0 80px;
	}

	.back-link {
		color: #999;
		font-size: 12px;
		text-decoration: none;
	}

	.education-heading {
		margin: 48px 0 36px;
		text-align: center;
	}

	.section-mark {
		width: 58px;
		height: 2px;
		margin: 0 auto 20px;
		background: var(--gold);
	}

	.education-heading p {
		margin: 8px 0;
		color: #777;
		font-size: 13px;
	}

	h1,
	h2 {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-weight: 400;
	}

	h1 {
		font-size: 44px;
	}

	.experience {
		position: relative;
		min-height: 560px;
		overflow: hidden;
		border-radius: 12px;
		background: #263d54;
		color: white;
	}

	.experience-image,
	.experience-overlay {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.experience-image {
		object-fit: cover;
	}

	.experience-image.museum-image {
		transform: perspective(1200px) rotateY(var(--museum-rotation)) scale(1.08);
		transition: transform 450ms ease;
	}

	.experience-overlay {
		background: linear-gradient(180deg, rgba(14, 24, 35, 0.35), rgba(14, 24, 35, 0.52));
	}

	.experience-toolbar {
		position: absolute;
		z-index: 1;
		top: 20px;
		right: 20px;
		left: 20px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.experience-toolbar > div {
		display: flex;
		gap: 10px;
		margin-left: auto;
	}

	.experience-toolbar button,
	.museum-controls button {
		width: 42px;
		height: 42px;
		border: 1px solid rgba(255, 255, 255, 0.55);
		border-radius: 8px;
		color: white;
		background: rgba(15, 26, 38, 0.36);
		font-size: 20px;
		cursor: pointer;
	}

	.experience-center {
		position: absolute;
		z-index: 1;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 18px;
		padding: 24px;
		text-align: center;
	}

	.experience-center p {
		max-width: 460px;
		line-height: 1.7;
	}

	.primary-button {
		min-height: 42px;
		padding: 0 20px;
		border: 0;
		border-radius: 5px;
		color: var(--dark);
		background: var(--light-gold);
		font:
			500 13px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.detective-panel {
		position: absolute;
		z-index: 1;
		right: 28px;
		bottom: 28px;
		width: min(460px, calc(100% - 56px));
		padding: 24px;
		border-radius: 12px;
		color: var(--dark);
		background: rgba(255, 255, 255, 0.96);
	}

	.eyebrow {
		margin: 0 0 10px;
		color: var(--gold);
		font-size: 10px;
		letter-spacing: 0.12em;
	}

	.detective-panel h2 {
		font-size: 24px;
		line-height: 1.3;
	}

	.answer-options {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 18px;
	}

	.answer-options button {
		padding: 8px 12px;
		border: 1px solid #ddd;
		border-radius: 5px;
		background: white;
		font:
			12px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	.answer-options button.selected {
		border-color: var(--primary);
		color: white;
		background: var(--primary);
	}

	.answer-feedback {
		margin: 14px 0 0;
		font-size: 12px;
	}

	.museum-controls {
		position: absolute;
		z-index: 1;
		right: 24px;
		bottom: 24px;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.museum-controls p {
		margin-left: 12px;
		font-size: 12px;
	}

	.education-more {
		margin-top: 64px;
	}

	.education-more h2 {
		font-size: 28px;
	}

	.education-more > div {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 14px;
		margin-top: 20px;
	}

	.education-more a {
		display: grid;
		gap: 8px;
		padding: 20px;
		border: 1px solid #eee;
		border-radius: 8px;
		color: inherit;
		font:
			19px 'Playfair Display',
			serif;
		text-decoration: none;
	}

	.education-more span {
		color: #777;
		font:
			12px 'Poppins',
			sans-serif;
	}

	.education-page.immersive {
		position: fixed;
		z-index: 100;
		inset: 0;
		max-width: none;
		min-height: 100vh;
		padding: 0;
		background: #131d28;
	}

	.immersive .experience {
		width: 100%;
		height: 100%;
		min-height: 100vh;
		border-radius: 0;
	}

	@media (max-width: 1100px) {
		.education-page:not(.immersive) {
			max-width: calc(100% - 48px);
		}
	}

	@media (max-width: 720px) {
		.education-page:not(.immersive) {
			max-width: calc(100% - 40px);
		}

		.education-heading {
			margin-top: 34px;
		}

		h1 {
			font-size: 36px;
		}

		.experience {
			min-height: 470px;
		}

		.detective-panel {
			right: 14px;
			bottom: 14px;
			width: calc(100% - 28px);
			padding: 18px;
		}

		.education-more > div {
			grid-template-columns: 1fr;
		}
	}
</style>
