import { useState } from "react";
import Recipie from "./Recipie";
import IngredientsList from "./IngredientsList";
import { getRecipeFromMistral } from "../ai";

function Enter() {
  const [ing, setIng] = useState(["oregano", "pasta", "paneer", "chicken"]);

  const [recipe, setRecipie] = useState(false);

  async function GetRecipie() {
    const generatedRecipie = await getRecipeFromMistral(ing);
    setRecipie(generatedRecipie);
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

      {ing.length > 0 && <IngredientsList GetRecipie={GetRecipie} ing={ing} />}

      {recipe && <Recipie recipe={recipe} />}
    </main>
  );
}

export default Enter;
