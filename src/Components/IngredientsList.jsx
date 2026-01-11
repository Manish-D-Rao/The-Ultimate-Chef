export default function IngredientsList(props) {
  const ingredientsListItems = props.ing.map((ingredient, index) => (
    <li key={index}>{ingredient}</li>
  ));

  return (
    <div className="main-list">
      <section>
        <div>
          <h2>Ingredients on hand:</h2>
          <ul className="ingredients-list" aria-live="polite">
            {ingredientsListItems}
          </ul>
        </div>

        {props.ing.length >= 4 && (
          <div className="get-recipe-container">
            <div ref={props.RecipeRef} className="left-get-recipe-container">
              <h3>Ready for a recipe?</h3>
              <p>Generate a recipe from your list of ingredients.</p>
            </div>
            <button onClick={props.onGetRecipe}>Get a recipe</button>
          </div>
        )}
      </section>
    </div>
  );
}
