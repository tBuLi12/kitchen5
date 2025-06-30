import { getRecipes } from '$lib/db.server';
import type { PageServerLoad } from './$types';

export const load = (async () => {
	const recipes = getRecipes();
	return { recipes };
}) satisfies PageServerLoad;
