<script lang="ts">
	import erase from '../assets/erase.svg';
	import { page } from '$app/state';
	import type { RecipeHeader } from '$lib/db.server';
	import { base } from '$app/paths';

	let search = $state('');

	const recipes: RecipeHeader[] = page.data.recipes;

	let filteredRecipes = $derived.by(() => {
		if (!search) return recipes;

		return recipes.filter((recipe) => recipe.name.includes(search));
	});

	let mode = $state('search' as 'search' | 'base');
</script>

<div class="bg-beige-10 flex h-full flex-col">
	<div class="flex grow flex-col gap-6 overflow-auto p-6">
		{#each filteredRecipes as recipe}
			<a
				class="bg-base-10 border-orange-10 flex h-42 flex-col overflow-hidden border-b-3 text-black shadow-md hover:brightness-100"
				href="{base}/recipe/{recipe.recipeId}"
			>
				<div class="relative flex grow items-center justify-center overflow-hidden">
					<img src="{base}/chicken.png" />
				</div>
				<div class="h-2/3 bg-[#ffd8b5] px-4 py-3 overflow-ellipsis">
					<div class="pb-0.5 text-xl font-medium">
						{recipe.name}
					</div>
					<div class="text-base-3 text-lg">
						{recipe.description}
					</div>
				</div>
			</a>
		{:else}
			<div class="h-full w-full text-xl text-base-3 flex items-center justify-center">
				No recipes found
			</div>
		{/each}
	</div>
	<div class="flex h-20 gap-4 bg-[#FFCFA6] p-4 shadow">
		{#if mode === 'base'}
			<button class="bg-yellow-8 text-base-1 flex h-12 grow items-center justify-center shadow-sm">
				Log in
			</button>
			<button
				class="bg-orange-9 text-base-10 flex h-12 grow items-center justify-center shadow-sm"
				onclick={() => (mode = 'search')}
			>
				Search
			</button>
		{:else if mode === 'search'}
			<input
				class="bg-base-10 border-orange-10 mt-auto h-12 min-w-0 grow border-l-3 p-3 text-lg shadow-sm outline-none"
				placeholder="Search"
				bind:value={search}
			/>
			<button
				class="icon-erase bg-orange-9 text-base-10 relative flex h-12 min-w-12 items-center justify-center p-3 shadow-sm hover:cursor-pointer"
				onclick={() => (search = '')}
				onpointerdown={(e) => e.preventDefault()}
			>
			</button>
		{/if}
	</div>
</div>

<style>
	.icon-erase::before {
		position: absolute;
		inset: 0.5rem;
		content: '';
		background-color: var(--color-base-10);
		mask-image: url('../assets/erase.svg');
	}
</style>
