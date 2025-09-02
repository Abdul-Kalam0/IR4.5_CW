import { useState } from "react";
import "./styles.css";

const GenderForm = () => {
  const [gender, setGender] = useState("");

  const genderHandler = (e) => {
    setGender(e.target.value);
  };
  return (
    <div>
      <form onChange={genderHandler}>
        <label>Select Gender: </label> <br />
        <input type="radio" name="gender" value="Male" /> Male
        <br />
        <input type="radio" name="gender" value="Female" /> Female
        <br />
        <input type="radio" name="gender" value="Other" /> Other
        <br />
      </form>
      <p>Selected Gender: {gender}</p>
    </div>
  );
};

const MealPreference = () => {
  const [meal, setMeal] = useState("");
  const mealHandler = (e) => {
    setMeal(e.target.value);
  };
  return (
    <div>
      <form onChange={mealHandler}>
        <label>Select your meal preference: </label> <br />
        <input type="radio" name="meal" value="Vegetarian" /> Vegetarian
        <br />
        <input type="radio" name="meal" value="Non-Vegetarian" /> Non-Vegetarian
        <br />
      </form>
      {<p>Selected Preference: {meal}</p>}
    </div>
  );
};

export default function App() {
  return (
    <div>
      <GenderForm />
      <br />
      <MealPreference />
    </div>
  );
}
