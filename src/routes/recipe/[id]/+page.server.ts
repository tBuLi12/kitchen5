import { getRecipe } from '$lib/db.server';
import { error, json } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load = (async ({ params }) => {
	const id = parseInt(params.id);
	if (isNaN(id)) throw error(404, 'Not found');

	const recipe = getRecipe(id);
	if (recipe == null) throw error(404, 'Not found');

	return { recipe };
}) satisfies PageServerLoad;
