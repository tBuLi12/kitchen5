import { Database } from 'bun:sqlite';

const db = new Database('db.sqlite', { create: true });

const text = await Bun.file(Bun.argv.at(-1)!).text();

const [name, description, ingredients, body] = text.split('---').map((section) => section.trim());

if (!name || !description || !ingredients || !body) {
	throw new Error('Invalid recipe');
}

db.query(
	`
    INSERT INTO recipes (name, description, ingredients, body)
    VALUES ($name, $description, $ingredients, $body)
`
).run({
	$name: name,
	$description: description,
	$ingredients: ingredients,
	$body: body
});
