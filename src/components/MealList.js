import React from "react";
import Meal from "./Meal";

// Component to display meal list and nutrients
export default function MealList({ mealData }) {
  // Extract nutrients data
  const nutrients = mealData.nutrients;

  return (
    <main>
      <section className="nutrients">
        <h1>Macros</h1>
        <ul>
          <li>Calories: {nutrients.calories.toFixed(1)}</li>
          <li>Carbohydrates: {nutrients.carbohydrates.toFixed(1)}</li>
          <li>Fat: {nutrients.fat.toFixed(1)}</li>
          <li>Protein: {nutrients.protein.toFixed(1)}</li>
        </ul>
      </section>

      <section className="meals">
        {mealData.meals.map((meal) => {
          return <Meal key={meal.id} meal={meal} />;
        })}
      </section>
    </main>
  );
}
