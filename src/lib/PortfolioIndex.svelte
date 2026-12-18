<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import XIcon from '@lucide/svelte/icons/x';
	import {
		Drawer,
		DrawerBackdrop,
		DrawerClose,
		DrawerContent,
		DrawerDescription,
		DrawerTitle,
		DrawerTrigger
	} from '@ui-sdk/svelte/drawer';
	import cover from '#lib/assets/poetry-cover.jpg?enhanced';

	let open = $state(false);
</script>

<Drawer bind:open side="right">
	<DrawerTrigger class="index-tab" aria-label="Open portfolio index">
		<span class="index-mark" aria-hidden="true">
			<i></i><i></i><i></i><i></i>
		</span>
		<span>Index</span>
	</DrawerTrigger>
	<DrawerBackdrop class="index-backdrop" />
	<DrawerContent class="index-sheet" initialFocus="content">
		<div class="sheet-top">
			<p class="sheet-owner">Raygen Rupe</p>
			<DrawerClose aria-label="Close portfolio index" class="sheet-close">
				<XIcon class="size-4" strokeWidth={2.2} aria-hidden="true" />
			</DrawerClose>
		</div>

		<div class="sheet-scroll">
			<header class="sheet-head">
				<DrawerTitle class="sheet-title">Portfolio index</DrawerTitle>
				<DrawerDescription class="sheet-desc">Beyond the BLOB.</DrawerDescription>
			</header>

			<section class="shelf" aria-labelledby="shelf-collections">
				<h3 id="shelf-collections" class="shelf-label">Collections</h3>
				<a class="poetry-link" href={resolve('/poetry')}>
					<span class="poetry-art">
						<enhanced:img src={cover} alt="" sizes="104px" />
					</span>
					<span class="poetry-copy">
						<span class="poetry-title">Poetry Portfolio</span>
						<span class="poetry-sub">A small collection</span>
						<span class="poetry-go">
							Enter
							<ArrowUpRightIcon class="size-3.5" strokeWidth={2.2} aria-hidden="true" />
						</span>
					</span>
				</a>
			</section>

			<div class="imprint">
				<svg class="imprint-mark" viewBox="0 0 96 40" aria-hidden="true">
					<circle cx="62" cy="13" r="8" fill="#ed492b" />
					<path
						d="M2 36 L28 14 L44 28 L55 18 L94 36"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linejoin="round"
					/>
				</svg>
				<p class="imprint-line">Raygen Rupe <span>·</span> <em>One Stone</em></p>
			</div>
		</div>

		<div class="sheet-foot">
			<DrawerClose class="sheet-done">Back to the BLOB</DrawerClose>
		</div>
	</DrawerContent>
</Drawer>

<style>
	:global(.index-tab) {
		display: inline-flex;
		min-height: 44px;
		align-items: center;
		gap: 0.55rem;
		padding: 0 0.75rem;
		border: 0;
		border-radius: 6px;
		background: transparent;
		color: var(--color-ink);
		font-family: var(--font-condensed);
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.17em;
		line-height: 1;
		text-transform: uppercase;
		cursor: pointer;
		transition:
			translate 160ms ease,
			background-color 160ms ease,
			color 160ms ease;
	}

	@media (max-width: 720px) {
		:global(.index-tab) {
			border: 1px solid rgb(35 31 32 / 0.18);
			border-radius: 999px;
			background: #fffdf7;
			box-shadow: 0 4px 14px rgb(0 0 0 / 0.16);
			padding: 0 0.85rem;
		}
	}

	:global(.index-tab:hover),
	:global(.index-tab:focus-visible),
	:global(.index-tab[data-open]) {
		translate: 0 -2px;
		background: var(--color-ink);
		color: #fff7e8;
	}

	:global(.index-tab:focus-visible) {
		outline: 2px solid var(--color-ink);
		outline-offset: 3px;
	}

	.index-mark {
		display: grid;
		grid-template-columns: repeat(2, 4px);
		grid-auto-rows: 4px;
		gap: 1px;
	}

	.index-mark i {
		display: block;
		border-radius: 1px;
	}

	.index-mark i:nth-child(1) {
		background: #36afc5;
	}

	.index-mark i:nth-child(2) {
		background: #d7df23;
	}

	.index-mark i:nth-child(3) {
		background: #ffdd00;
	}

	.index-mark i:nth-child(4) {
		background: #d93334;
	}

	:global(.index-backdrop) {
		background: rgb(35 31 32 / 0.58);
	}

	:global(.index-sheet) {
		width: min(430px, calc(100vw - 24px));
		height: calc(100dvh - var(--frame-inset) * 2);
		margin-block: var(--frame-inset);
		margin-right: var(--frame-inset);
		overflow: hidden;
		display: flex;
		flex-direction: column;
		border-radius: var(--frame-radius);
		background: #f7f1e3;
		color: var(--color-ink);
		font-family: var(--font-blob);
		box-shadow: -18px 0 50px rgb(0 0 0 / 0.22);
	}

	.sheet-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.1rem 1.4rem 0.9rem;
		border-bottom: 1px solid rgb(35 31 32 / 0.14);
	}

	.sheet-owner {
		font-family: var(--font-condensed);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
	}

	:global(.sheet-close) {
		display: inline-flex;
		width: 2.15rem;
		height: 2.15rem;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(35 31 32 / 0.22);
		border-radius: 999px;
		background: transparent;
		color: inherit;
		cursor: pointer;
		transition:
			background-color 150ms ease,
			border-color 150ms ease;
	}

	:global(.sheet-close:hover) {
		border-color: var(--color-ink);
		background: rgb(35 31 32 / 0.08);
	}

	.sheet-scroll {
		display: flex;
		min-height: 0;
		flex: 1;
		flex-direction: column;
		gap: 2rem;
		overflow-y: auto;
		padding: 1.7rem 1.4rem 1.6rem;
	}

	.sheet-head {
		display: grid;
		gap: 0.55rem;
	}

	:global(.sheet-title) {
		font-family: var(--font-poetry);
		font-size: clamp(2.3rem, 7vw, 3.1rem);
		font-weight: 500;
		letter-spacing: -0.025em;
		line-height: 0.98;
	}

	:global(.sheet-desc) {
		max-width: 28ch;
		font-size: 0.94rem;
		line-height: 1.55;
		color: rgb(35 31 32 / 0.68);
	}

	.shelf {
		display: grid;
		gap: 0.8rem;
	}

	.shelf-label {
		font-family: var(--font-condensed);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: rgb(35 31 32 / 0.7);
	}

	.poetry-link {
		display: grid;
		grid-template-columns: 6.5rem minmax(0, 1fr);
		overflow: hidden;
		border-radius: 10px;
		background: var(--color-ink);
		color: #fff7e8;
		text-decoration: none;
		transition:
			translate 180ms ease,
			box-shadow 180ms ease;
	}

	.poetry-link:hover,
	.poetry-link:focus-visible {
		translate: 0 -2px;
		box-shadow: 0 10px 26px -14px rgb(35 31 32 / 0.6);
	}

	.poetry-link:focus-visible {
		outline: 2px solid #c0391f;
		outline-offset: 3px;
	}

	.poetry-art {
		display: block;
		overflow: hidden;
		background: #ed492b;
	}

	.poetry-art :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 58% 62%;
	}

	.poetry-copy {
		display: flex;
		min-width: 0;
		flex-direction: column;
		gap: 0.35rem;
		padding: 1rem 1rem 0.95rem;
	}

	.poetry-title {
		font-family: var(--font-poetry);
		font-size: 1.55rem;
		font-weight: 500;
		letter-spacing: -0.015em;
		line-height: 1;
	}

	.poetry-sub {
		font-family: var(--font-condensed);
		font-size: 0.76rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: rgb(255 247 232 / 0.65);
	}

	.poetry-go {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		margin-top: 0.4rem;
		font-family: var(--font-condensed);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #f4c34f;
	}

	.imprint {
		display: grid;
		gap: 0.65rem;
		margin-top: auto;
		padding-top: 1.5rem;
	}

	.imprint-mark {
		width: 4.8rem;
		height: auto;
		color: var(--color-ink);
	}

	.imprint-line {
		font-family: var(--font-poetry);
		font-size: 1.05rem;
		line-height: 1.2;
		color: rgb(35 31 32 / 0.72);
	}

	.imprint-line span {
		color: rgb(35 31 32 / 0.4);
	}

	.imprint-line em {
		font-style: italic;
	}

	.sheet-foot {
		padding: 0.95rem 1.4rem 1.15rem;
		border-top: 1px solid rgb(35 31 32 / 0.14);
	}

	:global(.sheet-done) {
		display: inline-flex;
		width: 100%;
		align-items: center;
		justify-content: center;
		padding: 0.72rem 1rem;
		border: 1px solid var(--color-ink);
		border-radius: 4px;
		background: transparent;
		color: var(--color-ink);
		font-family: var(--font-condensed);
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		cursor: pointer;
		transition:
			background-color 150ms ease,
			color 150ms ease;
	}

	:global(.sheet-done:hover) {
		background: var(--color-ink);
		color: #fff7e8;
	}

	:global(.sheet-close:focus-visible),
	:global(.sheet-done:focus-visible) {
		outline: 2px solid #c0391f;
		outline-offset: 3px;
	}

	@media (prefers-reduced-motion: reduce) {
		:global(.index-tab),
		:global(.sheet-close),
		.poetry-link,
		:global(.sheet-done) {
			transition: none;
		}
	}
</style>
