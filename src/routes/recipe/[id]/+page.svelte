<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import type { Recipe } from '$lib/db.server';

	const recipe: Recipe = page.data.recipe;

	let mode = $state('ingredients' as 'ingredients' | 'directions');

	const inactiveClass = 'text-base-3 hover:brightness-95 hover:cursor-pointer';
	const activeClass = 'text-base-1 border-b-orange-10';
</script>

<div class="bg-beige-10 flex h-full min-h-0 flex-col">
	<img class="h-36 object-cover shadow-md" src="{base}/chicken.png" />
	<div class="border-orange-10 border-l-4 bg-[#ffd8b5] px-3 py-1.5 shadow-sm">
		<div class="-mb-0.5 text-lg font-medium">
			{recipe.name}
		</div>
		<div class="text-base-3 leading-tight">
			{recipe.description}
		</div>
	</div>
	<div class="flex min-h-0 grow flex-col gap-4 overflow-auto p-4">
		{#if mode === 'ingredients'}
			<div class="flex items-center justify-center text-xl font-semibold">
				<span class="p-1 text-3xl">🧈</span> Ingredients
			</div>
			<div class="whitespace-pre-wrap">{recipe.ingredients}</div>
		{:else if mode === 'directions'}
			<div class="flex items-center justify-center text-xl font-semibold">
				<span class="p-1 text-3xl">🔪</span> Directions
			</div>
			<div class="whitespace-pre-wrap">{recipe.body}</div>
		{/if}
	</div>
	<div class="border-base-4 flex h-14 min-h-14 bg-[#FFCFA6] drop-shadow-lg">
		<button
			class=" grow border-y-4 border-transparent text-lg font-medium {mode !== 'ingredients'
				? inactiveClass
				: activeClass}"
			onclick={() => (mode = 'ingredients')}
		>
			Ingredients
		</button>
		<button
			class=" grow border-y-4 border-transparent text-lg font-medium {mode !== 'directions'
				? inactiveClass
				: activeClass}"
			onclick={() => (mode = 'directions')}
		>
			Directions
		</button>
	</div>
</div>
