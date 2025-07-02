<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import type { Recipe } from '$lib/db.server';

	const recipe: Recipe = page.data.recipe;

	let mode = $state('ingredients' as 'ingredients' | 'directions');

	const inactiveClass = 'text-base-3 hover:brightness-95 hover:cursor-pointer';
	const activeClass = 'text-base-1 border-b-orange-10';
</script>

<div class="bg-beige-10 flex h-full flex-col">
	<img class="h-42 object-cover shadow-md" src="{base}/chicken.png" />
	<div class="bg-beige-10 flex h-full flex-col shadow-sm">
		<div class="border-orange-10 border-l-4 bg-[#ffd8b5] px-4 py-3 text-2xl font-medium shadow-sm">
			{recipe.name}
			<div class="text-base-3 pt-0.5 text-base">{recipe.description}</div>
		</div>
		<div class="flex h-full flex-col gap-4 p-4">
			{#if mode === 'ingredients'}
				<div class="flex items-center justify-center text-2xl font-semibold">
					<span class="p-1 text-4xl">🧈</span> Ingredients
				</div>
				<div class="text-lg whitespace-pre-wrap">{recipe.ingredients}</div>
			{:else if mode === 'directions'}
				<div class="flex items-center justify-center text-2xl font-semibold">
					<span class="p-1 text-4xl">🔪</span> Directions
				</div>
				<div class="text-lg whitespace-pre-wrap">{recipe.body}</div>
			{/if}
		</div>
		<div class="border-base-4 flex h-20 bg-[#FFCFA6] drop-shadow-lg">
			<button
				class=" grow border-y-4 border-transparent text-xl font-medium {mode !== 'ingredients'
					? inactiveClass
					: activeClass}"
				onclick={() => (mode = 'ingredients')}
			>
				Ingredients
			</button>
			<button
				class=" grow border-y-4 border-transparent text-xl font-medium {mode !== 'directions'
					? inactiveClass
					: activeClass}"
				onclick={() => (mode = 'directions')}
			>
				Directions
			</button>
		</div>
	</div>
</div>
