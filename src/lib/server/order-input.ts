type OrderProduct = {
	id: string;
	sizes: string[];
	color: 'blue' | 'green';
};

export type OrderInput = {
	customerName: string;
	customerPhone: string;
	address: string;
	city: string;
	province: string;
	postalCode: string;
	notes: string;
	quantity: number;
	size: string;
	color: 'blue' | 'green';
};

type OrderInputResult = { value: OrderInput } | { error: string };

function textValue(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

export function validateOrderInput(formData: FormData, product: OrderProduct): OrderInputResult {
	const productId = textValue(formData, 'productId');
	const customerName = textValue(formData, 'customerName');
	const customerPhone = textValue(formData, 'customerPhone');
	const address = textValue(formData, 'address');
	const city = textValue(formData, 'city');
	const province = textValue(formData, 'province');
	const postalCode = textValue(formData, 'postalCode');
	const notes = textValue(formData, 'notes');
	const quantityText = textValue(formData, 'quantity');
	const size = textValue(formData, 'size');
	const color = textValue(formData, 'color') || product.color;
	const quantity = Number(quantityText);
	const phoneDigits = customerPhone.replace(/\D/g, '').length;

	if (productId !== product.id) return { error: 'Produk yang dipilih tidak valid.' };
	if (!customerName || customerName.length > 120) {
		return { error: 'Nama pemesan wajib diisi (maksimal 120 karakter).' };
	}
	if (
		!customerPhone ||
		customerPhone.length > 30 ||
		!/^\+?[\d\s().-]+$/.test(customerPhone) ||
		phoneDigits < 8
	) {
		return { error: 'Masukkan nomor telepon aktif yang valid.' };
	}
	if (
		!address ||
		address.length > 500 ||
		!city ||
		city.length > 100 ||
		!province ||
		province.length > 100
	) {
		return { error: 'Alamat, kota/kabupaten, dan provinsi wajib diisi.' };
	}
	if (postalCode.length > 20 || notes.length > 1000) {
		return { error: 'Kode pos atau catatan terlalu panjang.' };
	}
	if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
		return { error: 'Jumlah pesanan harus antara 1 dan 99.' };
	}
	if (product.sizes.length > 0 && !product.sizes.includes(size)) {
		return { error: 'Pilih ukuran produk yang tersedia.' };
	}
	if (product.sizes.length === 0 && size) {
		return { error: 'Ukuran produk tidak valid.' };
	}
	if (color !== 'blue' && color !== 'green') {
		return { error: 'Warna produk tidak valid.' };
	}

	return {
		value: {
			customerName,
			customerPhone,
			address,
			city,
			province,
			postalCode,
			notes,
			quantity,
			size,
			color
		}
	};
}
