// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Locals {
			partner: {
				id: number;
				name: string;
				email: string;
				storeId: number;
				storeName: string;
				storeSlug: string;
				storeDescription: string;
				storeAddress: string;
				storePhone: string;
			} | null;
		}
		// interface Error {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
