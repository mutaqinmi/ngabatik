import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

const lessons = {
	ar: {
		title: 'Batik AR',
		description: 'Coba motif batik Tasikmalaya secara virtual.',
		image: '/assets/figma/product-1.png'
	},
	museum: {
		title: 'Museum 3D',
		description: 'Jelajahi galeri dan cerita batik dari dekat.',
		image: '/assets/figma/tech-2.png'
	},
	detective: {
		title: 'Detektif Batik',
		description: 'Kenali motif dan temukan makna di balik setiap pola.',
		image: '/assets/figma/tech-3.png'
	}
} as const;

export const load: PageServerLoad = ({ params }) => {
	const lesson = lessons[params.slug as keyof typeof lessons];

	if (!lesson) {
		error(404, 'Materi edukasi tidak ditemukan');
	}

	return { slug: params.slug, lesson };
};
