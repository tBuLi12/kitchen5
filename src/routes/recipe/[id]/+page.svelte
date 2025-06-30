<script lang="ts">
	import { page } from '$app/state';
	import type { Recipe } from '$lib/db.server';

	const recipe: Recipe = page.data.recipe;

	let mode = $state('ingredients' as 'ingredients' | 'directions');

	const inactiveClass = 'brightness-90 hover:brightness-95 hover:cursor-pointer';
</script>

<div class="bg-beige-10 flex h-full flex-col">
	<img class="h-42 object-cover shadow-md" src="/chicken.png" />
	<div class="bg-beige-10 flex h-full flex-col shadow-sm">
		<div class="bg-yellow-8 border-orange-10 border-l-4 px-4 py-3 text-xl shadow-sm">
			{recipe.name}
			<div class="text-base-2 pt-0.5 text-sm">{recipe.description}</div>
		</div>
		<div class="flex h-full flex-col gap-4 p-4">
			{#if mode === 'ingredients'}
				<div class="flex items-center justify-center text-xl font-semibold">
					<span class="text-3xl">🧈</span> Ingredients
				</div>
				<div class="whitespace-pre-wrap">{recipe.ingredients}</div>
			{:else if mode === 'directions'}
				<div class="flex items-center justify-center text-xl font-semibold">
					<span class="text-3xl">🔪</span>Directions
				</div>
				<div class="whitespace-pre-wrap">{recipe.body}</div>
			{/if}
		</div>
		<div class="bg-beige-18 border-base-4 flex h-18 drop-shadow-lg">
			<button
				class="bg-yellow-8 border-base-4 grow text-lg {mode !== 'ingredients' ? inactiveClass : ''}"
				onclick={() => (mode = 'ingredients')}
			>
				Ingredients
			</button>
			<button
				class="bg-yellow-8 grow text-lg {mode !== 'directions' ? inactiveClass : ''}"
				onclick={() => (mode = 'directions')}
			>
				Directions
			</button>
		</div>
	</div>
</div>
