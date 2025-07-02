import { getRecipe } from '$lib/db.server';
import { error, json } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load = (async ({ params }) => {
	const recipe = getRecipe(params.id);
	if (recipe == null) throw error(404, 'Not found');

	return { recipe };
}) satisfies PageServerLoad;
