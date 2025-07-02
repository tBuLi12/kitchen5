import { Database } from 'bun:sqlite';
import * as path from 'path';

const db = new Database('db.sqlite', { create: true });

const recipePath = Bun.argv.at(-1)!;
const id = path.parse(recipePath).name;

const text = await Bun.file(recipePath).text();

const [name, description, ingredients, body] = text.split('---').map((section) => section.trim());

if (!id || !name || !description || !ingredients || !body) {
	throw new Error('Invalid recipe');
}

db.query(
	`
    INSERT INTO recipes (recipe_id, name, description, ingredients, body)
    VALUES ($recipe_id, $name, $description, $ingredients, $body)
`
).run({
	$recipe_id: id,
	$name: name,
	$description: description,
	$ingredients: ingredients,
	$body: body
});
