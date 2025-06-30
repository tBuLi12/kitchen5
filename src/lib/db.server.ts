import { Database } from 'bun:sqlite';

const db = new Database('db.sqlite', { create: true });

db.run(`
    CREATE TABLE IF NOT EXISTS recipes (
        recipe_id integer PRIMARY KEY NOT NULL,
        name text NOT NULL,
        description text NOT NULL,
        body text NOT NULL,
        ingredients text NOT NULL
    ) STRICT;

    CREATE TABLE IF NOT EXISTS sessions (
        session_id TEXT NOT NULL PRIMARY KEY,
        secret_hash BLOB NOT NULL,
        created_at INTEGER NOT NULL
    ) STRICT;
`);

export type RecipeHeader = {
	recipeId: number;
	name: string;
	description: string;
};

const getRecipesQuery = db.query('SELECT recipe_id as "recipeId", name, description FROM recipes');

export function getRecipes(): RecipeHeader[] {
	return getRecipesQuery.all() as RecipeHeader[];
}

export type Recipe = RecipeHeader & {
	body: string;
	ingredients: string;
};

const getRecipeQuery = db.query(
	'SELECT recipe_id as "recipeId", name, description, body, ingredients FROM recipes WHERE recipe_id = $recipe_id'
);

export function getRecipe(recipe_id: number): Recipe | null {
	return getRecipeQuery.get({ $recipe_id: recipe_id }) as Recipe | null;
}

export type Session = {
	id: string;
	secretHash: Uint8Array;
	createdAt: number;
};

const insertSessionQuery = db.query(
	'INSERT INTO sessions (session_id, secret_hash, created_at) VALUES ($session_id, $secret_hash, $created_at)'
);

export function insertSession(session: Session) {
	insertSessionQuery.run({
		$session_id: session.id,
		$secret_hash: session.secretHash,
		$created_at: session.createdAt
	});
}

const getSessionQuery = db.query(
	'SELECT session_id as "sessionId", secret_hash as "secretHash", created_at as "createdAt" FROM sessions WHERE session_id = $session_id'
);

export function getSession(id: string): Session | null {
	return getSessionQuery.get({ $session_id: id }) as Session | null;
}

const deleteSessionQuery = db.query('DELETE FROM sessions WHERE session_id = $session_id');

export function deleteSession(id: string) {
	deleteSessionQuery.run({ $session_id: id });
}
