
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.NODE_ENV === 'test'
  ? path.join(__dirname, 'recipes-test.db')
  : path.join(__dirname, 'recipes.db');

const db = new sqlite3.Database(dbPath);

// Promise resolves when database setup is completely finished
db.ready = new Promise((resolve, reject) => {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        ingredients TEXT NOT NULL,
        instructions TEXT NOT NULL,
        cookTime TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) return reject(err);

      db.get("SELECT COUNT(*) AS count FROM recipes", (err, row) => {
        if (err) return reject(err);

        if (row.count > 0) {
          return resolve();
        }

        const sampleRecipes = [
          {
            name: 'Classic Chocolate Chip Cookies',
            ingredients: '2 cups all-purpose flour\n1 cup butter, softened\n3/4 cup brown sugar\n1/2 cup white sugar\n2 large eggs\n2 tsp vanilla extract\n1 tsp baking soda\n1 tsp salt\n2 cups chocolate chips',
            instructions: 'Preheat oven to 375°F. Mix butter and sugars until creamy. Beat in eggs and vanilla. Combine dry ingredients and mix into butter mixture. Stir in chocolate chips.',
            cookTime: '25 minutes'
          },
          {
            name: 'Simple Pasta Carbonara',
            ingredients: '400g spaghetti\n200g pancetta or bacon\n4 large eggs\n100g Parmesan cheese, grated\n2 cloves garlic, minced\nSalt and black pepper\n2 tbsp olive oil',
            instructions: 'Cook pasta. Cook pancetta until crispy. Whisk eggs with Parmesan. Combine with hot pasta and pancetta.',
            cookTime: '20 minutes'
          }
        ];

        db.run('BEGIN TRANSACTION', (err) => {
          if (err) return reject(err);

          const stmt = db.prepare(
            "INSERT INTO recipes (name, ingredients, instructions, cookTime) VALUES (?, ?, ?, ?)"
          );

          sampleRecipes.forEach(recipe => {
            stmt.run(
              recipe.name,
              recipe.ingredients,
              recipe.instructions,
              recipe.cookTime
            );
          });

          stmt.finalize((err) => {
            if (err) {
              db.run('ROLLBACK', () => reject(err));
              return;
            }

            db.run('COMMIT', (err) => {
              if (err) return reject(err);
              resolve();
            });
          });
        });
      });
    });
  });
});

module.exports = db;
