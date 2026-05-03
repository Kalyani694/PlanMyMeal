import React, { useState } from 'react'
import './WinterMeal.css'

const WinterMeal = () => {

  const [type, setType] = useState("veg");

  /* 🌱 VEG WINTER PLAN */
  const vegMeals = [
    {
      day: "Monday",
      breakfast: " Dosa/ Ghavane/ Amboli + coconut chutney",
      lunch: "Dal(Moong/Masoor/Dal Tadka(Temper)), roti, cucumber salad",
      dinner: "Vegetable soup(Tomato/ Mushroom/ Green Vegetable)",
    },
    {
      day: "Tuesday",
      breakfast: "Sprouts salad",
      lunch: "Fruit Vegetable(Bendi/ Tinda/ Lauki/ Parwal) + roti + salad",
      dinner: "Moong dal khichdi + salad",
    },
    {
      day: "Wednesday",
      breakfast: "Poha/ Upama/ Sabudana khichdi/ Vegetable sandwich",
      lunch:
        "Chickpea/ Rajama/ Sabut Masoor(Akkha Masoor)/ Green gram/ Pigeon pea(arher/ red Gram) + roti + rice + salad",
      dinner: "Khichdi/ Daliya/ Dal Dokali(Dal Chikoli)+ salad",
    },
    {
      day: "Thursday",
      breakfast: "Cheela(Besan/ Moong dal)/ Thalipit + mint chutney",
      lunch:
        "Fruit Vegetable(Cabbage/ Ridge Gourd(Dodka)/ Beans/ Capsicum/ Raddish/ ) + roti + salad",
      dinner: "paneer burji/ pavbhaji/karu kari/ misal + roti",
    },
    {
      day: "Friday",
      breakfast: "Paratha(Aloo/ Gobhi/ Methi/Paneer/ Mix Vegetable)",
      lunch:
        "Green vegetable(Spinach/ Pokara(Amaranthus Blitum)/ Tandulka/ Sarson(Mustard Green)/  ) + roti + salad",
      dinner: "Vegetable pulao + salad",
    },
    {
      day: "Saturday",
      breakfast: "Maggi(Homemade)/ Vegitable Daliya/ Vegetable sandwich",
      lunch: "Desi Dish In your style + roti + salad",
      dinner: "Soup(Brocoli/ Mushroom/ Green Vegetable) + toast",
    },
    {
      day: "Sunday",
      breakfast: "Idli/ Vada/ Appam + Sambar + coconut chutney",
      lunch: "Desi Thali In your style",
      dinner: "Fruit bowl + milk",
    },
  ];
     const nonVegMeals = [
    {
      day: "Monday",
      breakfast: "Boiled eggs + toast",
      lunch: "Chicken curry + roti",
      dinner: "Grilled chicken salad"
    },
    {
      day: "Tuesday",
      breakfast: "Omelette + bread",
      lunch: "Fish curry + rice",
      dinner: "Egg bhurji + roti"
    },
    {
      day: "Wednesday",
      breakfast: "Egg sandwich",
      lunch: "Chicken biryani",
      dinner: "Soup + chicken pieces"
    },
    {
      day: "Thursday",
      breakfast: "Boiled eggs",
      lunch: "Chicken curry + rice",
      dinner: "Grilled fish"
    },
    {
      day: "Friday",
      breakfast: "Omelette",
      lunch: "Egg curry + roti",
      dinner: "Chicken salad"
    },
    {
      day: "Saturday",
      breakfast: "Egg dosa",
      lunch: "Fish fry + rice",
      dinner: "Chicken soup"
    },
    {
      day: "Sunday",
      breakfast: "Egg sandwich",
      lunch: "Chicken thali",
      dinner: "Light soup"
    }
  ];

  const meals = type === "veg" ? vegMeals : nonVegMeals;

  return (
    <div className="winter-page theme-winter">

      <div className="winter-header">
        <h1>❄️ Winter Meal Plan</h1>
        <p>Warm, energy-rich foods to keep you healthy in winter</p>

        {/* 🔥 TOGGLE */}
        <div className="winter-meal-toggle">
          <button
            className={type === "veg" ? "active" : ""}
            onClick={() => setType("veg")}
          >
            🌱 Veg
          </button>

          <button
            className={type === "nonveg" ? "active" : ""}
            onClick={() => setType("nonveg")}
          >
            🍗 Non-Veg
          </button>
        </div>
      </div>

      <div className="winter-meal-grid">
        {meals.map((meal, index) => (
          <div className="winter-meal-card" key={index}>

            <div className="day-badge">{meal.day}</div>

            <table className="winter-meal-table">
              <tbody>
                <tr>
                  <td>🍳 Breakfast</td>
                  <td>{meal.breakfast}</td>
                </tr>
                <tr>
                  <td>🍛 Lunch</td>
                  <td>{meal.lunch}</td>
                </tr>
                <tr>
                  <td>🌙 Dinner</td>
                  <td>{meal.dinner}</td>
                </tr>
              </tbody>
            </table>

          </div>
        ))}
      </div>

    </div>
  )
}

export default WinterMeal