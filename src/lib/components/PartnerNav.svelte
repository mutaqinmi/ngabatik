<script lang="ts">
	import LogOut from '@lucide/svelte/icons/log-out';
	import UserRound from '@lucide/svelte/icons/user-round';
	import { resolve } from '$app/paths';

	type Props = {
		active: 'products' | 'catalog' | 'orders' | 'store';
	};

	let { active }: Props = $props();
</script>

<nav class="partner-nav" aria-label="Navigasi mitra">
	<a
		class:active={active === 'products'}
		href={resolve('/partner/[...path]', { path: 'products' })}
	>
		Produk
	</a>
	<a class:active={active === 'catalog'} href={resolve('/partner/[...path]', { path: 'catalog' })}>
		Katalog
	</a>
	<a class:active={active === 'store'} href={resolve('/partner/[...path]', { path: 'store' })}>
		Profil Toko
	</a>
	<a class:active={active === 'orders'} href={resolve('/partner/[...path]', { path: 'orders' })}>
		Pesanan
	</a>
	<a
		class="partner-user"
		href={resolve('/partner/[...path]', { path: 'store' })}
		aria-label="Pengaturan akun"
	>
		<UserRound size={20} strokeWidth={1.8} aria-hidden="true" />
	</a>
	<form method="POST" action="?/logout">
		<button type="submit"><LogOut size={14} strokeWidth={1.8} aria-hidden="true" />Keluar</button>
	</form>
</nav>

<style>
	.partner-nav {
		min-height: 58px;
		display: flex;
		align-items: center;
		gap: 48px;
		padding: 0 max(24px, calc((100vw - 1062px) / 2));
		background: #fafafa;
	}

	.partner-nav a {
		position: relative;
		padding: 18px 0;
		color: var(--dark);
		font-size: 14px;
		text-decoration: none;
		white-space: nowrap;
	}

	.partner-nav a.active::after {
		position: absolute;
		right: 0;
		bottom: 12px;
		left: 0;
		height: 2px;
		content: '';
		background: var(--gold);
	}

	.partner-nav .partner-user {
		margin-left: auto;
		color: var(--gold);
		font-size: 24px;
	}

	.partner-nav form {
		margin-left: 0;
	}

	.partner-nav button {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		border: 0;
		color: #777;
		background: transparent;
		font:
			12px 'Poppins',
			sans-serif;
		cursor: pointer;
	}

	@media (max-width: 720px) {
		.partner-nav {
			gap: 18px;
			overflow-x: auto;
			scrollbar-width: none;
		}

		.partner-nav::-webkit-scrollbar {
			display: none;
		}

		.partner-nav form {
			margin-left: auto;
		}
	}
</style>
