<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { resolve } from '$app/paths';

	const values = [
		{
			title: 'Pelestarian Budaya',
			description:
				'Mengenalkan motif dan makna batik agar warisan budaya tetap hidup lintas generasi.',
			icon: '✳'
		},
		{
			title: 'Dukung Pengrajin Lokal',
			description: 'Memberi ruang bagi mitra pengrajin untuk memajang dan mengelola produknya.',
			icon: '⌂'
		},
		{
			title: 'Mudah Dijelajahi',
			description: 'Katalog dengan pencarian dan filter, sehingga batik pilihan mudah ditemukan.',
			icon: '⌕'
		}
	];

	const team = [
		{ name: 'Abang', role: 'Pengembangan', initials: 'A' },
		{ name: 'Nabila', role: 'Desain', initials: 'N' },
		{ name: 'Upi', role: 'Konten', initials: 'U' },
		{ name: 'Aul', role: 'Riset', initials: 'A' },
		{ name: 'Showcase', role: 'Kolaborasi', initials: 'S' }
	];
</script>

<svelte:head>
	<title>Tentang NgaBatik | Warisan Batik Tasikmalaya</title>
	<meta
		name="description"
		content="Kenali cerita, nilai, dan tujuan NgaBatik dalam melestarikan batik Tasikmalaya."
	/>
</svelte:head>

<SiteHeader activePage="about" />

<main class="about-page">
	<section class="about-hero">
		<h1>Mengenal <em>NgaBatik</em>, Warisan Batik Tasikmalaya</h1>
		<p>
			Mengenal lebih dekat keindahan batik tulis Tasikmalaya, merayakan kekayaan motifnya, dan
			menjaga warisan budaya agar terus hidup lintas generasi.
		</p>
	</section>

	<section class="story-section">
		<div class="story-images">
			<img
				class="story-image-main"
				src="/assets/figma/motif-grid-1.png"
				alt="Motif batik Tasikmalaya"
			/>
			<img
				class="story-image-detail"
				src="/assets/figma/motif-grid-3.png"
				alt="Detail ragam hias batik"
			/>
		</div>
		<div class="story-copy">
			<div class="section-mark"></div>
			<h2>Cerita di Balik NgaBatik</h2>
			<p>
				Batik Tasikmalaya punya motif dan cerita khas yang diwariskan turun-temurun. Namun banyak
				pengrajin masih sulit menjangkau pembeli di luar daerahnya, dan banyak anak muda belum
				mengenal kekayaan di balik setiap kain.
			</p>
			<p>
				NgaBatik hadir untuk menjembatani keduanya: katalog produk yang mudah dijelajahi, materi
				edukasi tentang motif dan makna batik, serta dasbor khusus bagi mitra untuk mengelola produk
				dan pesanan.
			</p>
		</div>
	</section>

	<section class="quote-section">
		<div class="quote-mark">“</div>
		<blockquote>
			Batik Tasikmalaya bukan sekadar kain, melainkan warisan cerita dan jiwa perajin yang harus
			terus hidup. Lewat NgaBatik, kami berharap generasi muda makin dekat, paham maknanya, dan
			bangga memakainya.
		</blockquote>
		<div class="quote-author">
			<strong>Ibu Tia Rosita</strong>
			<span>Pengusaha Batik</span>
		</div>
	</section>

	<section class="values-section">
		<div class="section-mark"></div>
		<h2>Kenapa NgaBatik</h2>
		<div class="values-grid">
			{#each values as value (value.title)}
				<article class="value-card">
					<div class="value-icon" aria-hidden="true">{value.icon}</div>
					<h3>{value.title}</h3>
					<p>{value.description}</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="team-section">
		<div class="section-mark"></div>
		<h2>Tim Kami</h2>
		<div class="team-grid">
			{#each team as member (member.name)}
				<article class="team-card">
					<div class="team-avatar" aria-hidden="true">{member.initials}</div>
					<h3>{member.name}</h3>
					<p>{member.role}</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="join about-join">
		<h2>Yuk, jadi bagian dari <em>NgaBatik</em>!</h2>
		<p>
			Pengrajin maupun pecinta batik, mari bersama menjaga batik Tasikmalaya tetap hidup. Jelajahi
			koleksi kami atau bergabung sebagai mitra.
		</p>
		<a class="button" href={resolve('/partner/login')}>Gabung Mitra</a>
	</section>
</main>

<SiteFooter />

<style>
	.about-page {
		max-width: 1062px;
		margin: 0 auto;
		padding: 74px 0 0;
	}

	.about-hero {
		max-width: 836px;
		margin: 0 auto 72px;
		text-align: center;
	}

	h1,
	h2,
	blockquote {
		margin: 0;
		font-family: 'Playfair Display', serif;
		font-weight: 400;
	}

	.about-hero h1 {
		font-size: clamp(42px, 5vw, 58px);
		line-height: 1.2;
	}

	.about-hero h1 em {
		color: var(--gold);
		font-style: normal;
	}

	.about-hero p {
		max-width: 550px;
		margin: 24px auto 0;
		font-size: 13px;
		line-height: 1.8;
	}

	.story-section {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		align-items: center;
		gap: 54px;
	}

	.story-images {
		height: 420px;
		display: grid;
		grid-template-columns: 1fr 0.8fr;
		align-items: center;
		gap: 12px;
	}

	.story-images img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.story-image-main {
		border-radius: 0 0 0 56px;
	}

	.story-image-detail {
		max-height: 310px;
		border-radius: 0 56px 0 0;
	}

	.section-mark {
		width: 58px;
		height: 2px;
		margin-bottom: 28px;
		background: var(--gold);
	}

	.story-copy h2,
	.values-section h2,
	.team-section h2 {
		font-size: 42px;
		line-height: 1.2;
	}

	.story-copy p {
		margin: 24px 0 0;
		color: #4a4640;
		font-size: 13px;
		line-height: 1.85;
	}

	.quote-section {
		position: relative;
		max-width: 720px;
		margin: 100px auto;
		padding: 44px 60px;
		border-radius: 8px;
		background: #fbf8f2;
		text-align: center;
	}

	.quote-mark {
		color: var(--gold);
		font-family: 'Playfair Display', serif;
		font-size: 72px;
		line-height: 0.7;
	}

	blockquote {
		margin-top: 20px;
		font-size: 25px;
		line-height: 1.55;
	}

	.quote-author {
		display: grid;
		gap: 5px;
		margin-top: 22px;
		font-size: 13px;
	}

	.quote-author span,
	.team-card p {
		color: #777;
		font-size: 12px;
	}

	.values-section,
	.team-section {
		padding: 54px 0 84px;
	}

	.values-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 26px;
		margin-top: 44px;
	}

	.value-card {
		padding: 24px 8px;
	}

	.value-icon {
		width: 64px;
		height: 64px;
		display: grid;
		place-items: center;
		margin-bottom: 24px;
		border-radius: 50%;
		color: var(--primary);
		background: #eef4f7;
		font-size: 30px;
	}

	.value-card h3,
	.team-card h3 {
		margin: 0;
		font-size: 16px;
		font-weight: 500;
	}

	.value-card p {
		max-width: 290px;
		margin: 12px 0 0;
		color: #5e5a54;
		font-size: 12px;
		line-height: 1.8;
	}

	.team-grid {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 16px;
		margin-top: 42px;
	}

	.team-avatar {
		width: 100%;
		aspect-ratio: 200 / 252;
		display: grid;
		place-items: center;
		color: #fff;
		background: linear-gradient(145deg, #86afcd, #3a588a);
		font-family: 'Playfair Display', serif;
		font-size: 64px;
	}

	.team-card h3 {
		margin-top: 12px;
	}

	.team-card p {
		margin: 4px 0 0;
	}

	.about-join {
		max-width: none;
		min-height: 373px;
		margin: 0 0 96px;
		padding: 32px;
		border-radius: 20px;
		text-align: center;
		background: var(--light-gold);
	}

	.about-join h2 {
		font-size: clamp(34px, 4vw, 48px);
	}

	.about-join h2 em {
		color: var(--gold);
		font-style: normal;
	}

	.about-join p {
		max-width: 500px;
		margin: 22px auto 28px;
		font-size: 12px;
		line-height: 1.7;
	}

	.button {
		min-height: 36px;
		display: inline-flex;
		align-items: center;
		padding: 0 16px;
		border-radius: 5px;
		color: white;
		background: var(--blue);
		font-size: 13px;
		text-decoration: none;
	}

	@media (max-width: 1100px) {
		.about-page {
			max-width: calc(100% - 48px);
		}
	}

	@media (max-width: 720px) {
		.about-page {
			max-width: calc(100% - 40px);
			padding-top: 56px;
		}

		.story-section {
			grid-template-columns: 1fr;
			gap: 30px;
		}

		.story-images {
			height: 300px;
		}

		.story-copy h2,
		.values-section h2,
		.team-section h2 {
			font-size: 34px;
		}

		.quote-section {
			margin: 64px auto;
			padding: 34px 24px;
		}

		blockquote {
			font-size: 20px;
		}

		.values-grid {
			grid-template-columns: 1fr;
			gap: 8px;
			margin-top: 20px;
		}

		.value-card {
			padding: 18px 0;
		}

		.team-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.about-join {
			margin-bottom: 48px;
			padding: 28px 20px;
		}
	}
</style>
