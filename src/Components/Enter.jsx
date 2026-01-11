import { useState, useRef, useEffect } from "react";
import Recipe from "./Recipe";
import IngredientsList from "./IngredientsList";
import { getRecipeFromMistral } from "../ai";

function Enter() {
  const [ing, setIng] = useState([]);

  const [recipe, setRecipe] = useState("");

  const recipeSection = useRef(null);

  useEffect(() => {
    if (recipe != "" && recipeSection !== null) {
      recipeSection.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipe]);

  async function GetRecipe() {
    const generatedRecipe = await getRecipeFromMistral(ing);
    setRecipe(generatedRecipe);
  }

  function AddIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIng((prevIng) => [...prevIng, newIngredient]);
  }

  return (
    <main>
      <form action={AddIngredient} id="form-container">
        <input
          className="ingredient"
          aria-label="Add ingredient"
          type="text"
          placeholder="e.g. Oregano"
          name="ingredient"
        />
        <button className="add-ingredient">+ Add ingredient</button>
      </form>

      {ing.length > 0 && (
        <IngredientsList
          RecipeRef={recipeSection}
          onGetRecipe={GetRecipe}
          ing={ing}
        />
      )}

      {recipe && <Recipe recipe={recipe} />}
    </main>
  );
}

export default Enter;
