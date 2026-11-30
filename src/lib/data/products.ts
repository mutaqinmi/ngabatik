export type BatikProduct = {
	id: string;
	name: string;
	image: string;
	price: number;
	color: 'blue' | 'green';
	sizes: string[];
	category: string;
	pattern: string;
	description: string;
	store: {
		id: string;
		name: string;
		slug: string;
		address: string;
		phone: string;
	};
	catalog: {
		id: string;
		name: string;
		slug: string;
	} | null;
};

export const formatPrice = (price: number) =>
	new Intl.NumberFormat('id-ID', {
		style: 'currency',
		currency: 'IDR',
		maximumFractionDigits: 0
	}).format(price);
