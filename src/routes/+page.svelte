<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>NgaBatik - Warisan Batik Tasikmalaya</title>
	<meta name="description" content="Mengenal dan menjelajahi keindahan batik tulis Tasikmalaya." />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Italiana&family=Playfair+Display:wght@400&family=Poppins:wght@300;400;500&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<SiteHeader />

<main>
	<section class="hero" id="jelajahi">
		<div class="hero-copy">
			<h1>Dari <em>Tasikmalaya</em>, Untuk <br />Warisan Nusantara.</h1>
			<p>
				Mengenal lebih dekat keindahan batik tulis Tasikmalaya, merayakan kekayaan motifnya, dan
				menjaga warisan budaya agar terus hidup lintas generasi.
			</p>
			<a class="button" href={resolve('/products')}>Jelajahi Batik</a>
		</div>
		<img
			class="hero-ribbon"
			src="/assets/figma/ribbon.png"
			alt="Ragam kain batik biru Tasikmalaya"
		/>
	</section>

	<section class="story" id="tentang">
		<div class="motif-grid" aria-label="Motif batik Tasikmalaya">
			<img src="/assets/figma/motif-grid-4.png" alt="" />
			<img src="/assets/figma/motif-grid-3.png" alt="" />
			<img src="/assets/figma/motif-grid-2.png" alt="" />
			<img src="/assets/figma/motif-grid-1.png" alt="" />
		</div>
		<div class="story-copy">
			<div class="section-mark" aria-hidden="true"></div>
			<h2>Jejak Seni dalam<br />Setiap Goresan Malam.</h2>
			<p>
				Setiap helai batik Tasikmalaya menyimpan cerita tentang alam, budaya, dan ketekunan para
				perajin lokal. NgaBatik hadir menjembatani karya autentik para pembatik daerah agar tetap
				dicintai lintas generasi.
			</p>
			<a class="text-link" href="#teknologi">
				Baca Selengkapnya
				<img src="/assets/figma/arrow.svg" alt="" />
			</a>
		</div>
	</section>

	<section class="collection" id="koleksi">
		<div class="section-heading">
			<div class="section-mark" aria-hidden="true"></div>
			<h2>Koleksi Pilihan untuk Setiap Momen.</h2>
			<p>
				Temukan ragam kemeja dan blus batik tulis maupun cap dengan potongan modern serta motif khas
				Tasikmalaya.
			</p>
		</div>
		<div class="product-grid">
			{#each data.products as product (product.id)}
				<a
					class="product-card"
					href={resolve('/products/[id]', { id: product.id })}
					aria-label={`Lihat koleksi produk ${product.name}`}
				>
					<img src={product.image} alt={product.name} />
				</a>
			{/each}
			{#if data.products.length === 0}
				<p class="empty-collection">Koleksi produk akan segera hadir.</p>
			{/if}
		</div>
	</section>

	<section class="technology" id="teknologi">
		<div class="technology-copy">
			<div class="section-mark light" aria-hidden="true"></div>
			<h2>Jelajahi Batik dengan<br />Sentuhan Teknologi.</h2>
			<p>
				NgaBatik menghadirkan pengalaman interaktif untuk mengenal sejarah, makna filosofi, hingga
				mencoba langsung motif batik Tasikmalaya secara virtual.
			</p>
		</div>
		<div class="technology-images">
			<img src="/assets/figma/tech-1.png" alt="Pengalaman interaktif batik" />
			<img src="/assets/figma/tech-2.png" alt="Edukasi batik di layar" />
			<img src="/assets/figma/tech-3.png" alt="Galeri budaya batik" />
		</div>
	</section>

	<section class="join" id="mitra">
		<h2>Yuk, jadi bagian dari <em>NgaBatik</em>!</h2>
		<p>Pengrajin maupun pecinta batik, mari bersama menjaga batik Tasikmalaya tetap hidup.</p>
		<a class="button" href="#mitra">Gabung Mitra</a>
	</section>
</main>

<SiteFooter />
