import React, { useState, useEffect } from "react";

// Full list of dishes
const dishes = [
  "Roti with Potato sabji",
  "Khichdi-Kadhi",
  "Dal-Rice",
  "Dalfry and rice",
  "Pav Bhaji",
  "Sandwich",
  "Burrito",
  "Enchiladas",
  "Quesadilla",
  "Panipuri",
  "Sabudana Khichdi",
  "Sev usal",
  "Chhole Puri",
  "Puff",
  "Roti with Bhindi sabji",
  "Roti with Mix veg. sabji",
  "Moong and rice",
  "Paneer sabji and Paratha",
  "Thepla",
  "Noodles",
  "Frankie wraps",
  "Roti and Eggplant sabji",
  "Idli and Sambhar",
  "Dosa and Sambhar",
  "Besan Chilla",
  "Moong chilla",
  "Sooji Chilla",
  "Eating out (Pizza, Subway, Pita pit, Osmows)",
];

const riceDishes = [
  "Khichdi-Kadhi",
  "Dal-Rice",
  "Dalfry and rice",
  "Moong and rice",
];

const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

// Function to shuffle an array
function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// Generate all weeks of the year (52 weeks)
function generateYearlyMenu() {
  const weeks = [];
  let remainingDishes = shuffleArray(dishes.filter(d => d !== "Eating out (Pizza, Subway, Pita pit, Osmows)"));

  for (let w = 1; w <= 52; w++) {
    const weekMenu = [];

    // Pick 7 dishes for the week
    while (weekMenu.length < 7) {
      if (remainingDishes.length === 0) {
        remainingDishes = shuffleArray(dishes.filter(d => d !== "Eating out (Pizza, Subway, Pita pit, Osmows)"));
      }
      const dish = remainingDishes.shift();
      weekMenu.push(dish);
    }

    // Add "Eating out" once per month (week 4, 8, 12...)
    if (w % 4 === 0) {
      const randomDay = Math.floor(Math.random() * 7);
      weekMenu[randomDay] = "Eating out (Pizza, Subway, Pita pit, Osmows)";
    }

    // Avoid consecutive rice dishes
    for (let i = 0; i < weekMenu.length - 1; i++) {
      if (riceDishes.includes(weekMenu[i]) && riceDishes.includes(weekMenu[i + 1])) {
        for (let j = i + 2; j < weekMenu.length; j++) {
          if (!riceDishes.includes(weekMenu[j])) {
            [weekMenu[i + 1], weekMenu[j]] = [weekMenu[j], weekMenu[i + 1]];
            break;
          }
        }
      }
    }

    weeks.push(weekMenu);
  }

  return weeks;
}

export default function App() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [yearlyMenu, setYearlyMenu] = useState([]);

  useEffect(() => {
    setYearlyMenu(generateYearlyMenu());
  }, []);

  if (yearlyMenu.length === 0) return <p>Loading menu...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>🍲 Weekly Meal Planner</h1>
      <h2>Week {currentWeek}</h2>

      <ul>
        {yearlyMenu[currentWeek - 1].map((dish, index) => (
          <li key={index}>{days[index]}: {dish}</li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setCurrentWeek(prev => Math.max(prev - 1, 1))} style={{ marginRight: "10px" }}>
          ⬅️ Previous Week
        </button>
        <button onClick={() => setCurrentWeek(prev => Math.min(prev + 1, 52))}>
          Next Week ➡️
        </button>
      </div>
    </div>
  );
}
