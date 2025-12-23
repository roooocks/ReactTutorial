import { useState } from "react";
import Recipe from "./Recipe";

const RecipeList = () => {
  const [recipes, setRecipes] = useState([
    {
      id: "greek-salad",
      name: "Greek Salad",
      ingredients: ["tomatoes", "cucumber", "onion", "olives", "feta"],
    },
    {
      id: "hawaiian-pizza",
      name: "Hawaiian Pizza",
      ingredients: [
        "pizza crust",
        "pizza sauce",
        "mozzarella",
        "ham",
        "pineapple",
      ],
    },
    {
      id: "hummus",
      name: "Hummus",
      ingredients: ["chickpeas", "olive oil", "garlic cloves", "lemon", "tahini"],
    },
  ]);

  const handleRemoveRecipe = (id: string) => {
    setRecipes(recipes => (
      recipes.filter(recipe => (
        recipe.id !== id
      ))
    ));
  };

  return (
    <>
      <h1>Recipes</h1>
      <ul style={{ padding: 0 }}>
        {recipes.map(recipe => (
          <li key={recipe.id} style={{ listStyle: 'none' }}>
            <Recipe
              {...recipe}
              handleRemoveRecipe={handleRemoveRecipe}
            />
          </li>
        ))}
      </ul>
    </>
  );
};

export default RecipeList;