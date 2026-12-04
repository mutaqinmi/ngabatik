<script lang="ts">
	type Props = {
		values?: {
			customerName?: string;
			customerPhone?: string;
			address?: string;
			city?: string;
			province?: string;
			postalCode?: string;
			notes?: string;
		};
	};

	let { values }: Props = $props();
</script>

<label>
	Nama penerima
	<input
		name="customerName"
		autocomplete="name"
		maxlength="120"
		value={values?.customerName ?? ''}
		required
	/>
</label>
<label>
	Nomor telepon aktif
	<input
		name="customerPhone"
		type="tel"
		autocomplete="tel"
		maxlength="30"
		placeholder="+62 812 3456 7890"
		value={values?.customerPhone ?? ''}
		required
	/>
</label>
<label>
	Alamat lengkap
	<textarea
		name="address"
		autocomplete="street-address"
		maxlength="500"
		rows="3"
		placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan"
		required>{values?.address ?? ''}</textarea
	>
</label>
<div class="location-fields">
	<label>
		Kota/Kabupaten
		<input
			name="city"
			autocomplete="address-level2"
			maxlength="100"
			value={values?.city ?? ''}
			required
		/>
	</label>
	<label>
		Provinsi
		<input
			name="province"
			autocomplete="address-level1"
			maxlength="100"
			value={values?.province ?? ''}
			required
		/>
	</label>
</div>
<label>
	Kode pos <span>(opsional)</span>
	<input
		name="postalCode"
		autocomplete="postal-code"
		maxlength="20"
		value={values?.postalCode ?? ''}
	/>
</label>
<label>
	Catatan untuk mitra <span>(opsional)</span>
	<textarea name="notes" maxlength="1000" rows="3">{values?.notes ?? ''}</textarea>
</label>

<style>
	label {
		display: grid;
		gap: 7px;
		font-size: 13px;
		font-weight: 500;
	}

	label span {
		display: inline;
		color: #888;
		font-size: 12px;
		font-weight: 400;
	}

	input,
	textarea {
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

	textarea {
		min-height: 84px;
		resize: vertical;
	}

	input:focus-visible,
	textarea:focus-visible {
		border-color: var(--dark-blue);
		outline: 2px solid rgba(58, 88, 138, 0.2);
		outline-offset: 1px;
	}

	.location-fields {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}

	@media (max-width: 520px) {
		.location-fields {
			grid-template-columns: 1fr;
		}
	}
</style>
