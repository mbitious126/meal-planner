import React, { useState, useEffect } from "react";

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

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function generateWeeklyMenu(weekNumber) {
  let shuffled = shuffleArray(dishes.filter((d) => d !== "Eating out (Pizza, Subway, Pita pit, Osmows)"));

  // Insert Eating Out once a month (week 4, 8, 12...)
  if (weekNumber % 4 === 0) {
    const randomDay = Math.floor(Math.random() * 7);
    shuffled[randomDay] = "Eating out (Pizza, Subway, Pita pit, Osmows)";
  }

  // Pick first 7 unique dishes
  let weekPlan = shuffled.slice(0, 7);

  // Avoid consecutive rice dishes
  for (let i = 0; i < weekPlan.length - 1; i++) {
    if (riceDishes.includes(weekPlan[i]) && riceDishes.includes(weekPlan[i + 1])) {
      // swap with a non-rice dish further ahead
      for (let j = i + 2; j < weekPlan.length; j++) {
        if (!riceDishes.includes(weekPlan[j])) {
          [weekPlan[i + 1], weekPlan[j]] = [weekPlan[j], weekPlan[i + 1]];
          break;
        }
      }
    }
  }

  return weekPlan;
}

export default function App() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    setMenu(generateWeeklyMenu(currentWeek));
  }, [currentWeek]);

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Weekly Meal Planner</h1>
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-4">Week {currentWeek}</h2>
        <ul className="space-y-3">
          {menu.map((dish, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center p-3 bg-orange-100 rounded-xl"
            >
              <span className="font-medium">{days[idx]}</span>
              <span>{dish}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrentWeek((w) => Math.max(1, w - 1))}
            className="px-4 py-2 bg-gray-300 rounded-xl hover:bg-gray-400"
          >
            ◀ Previous Week
          </button>
          <button
            onClick={() => setCurrentWeek((w) => w + 1)}
            className="px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600"
          >
            Next Week ▶
          </button>
        </div>
      </div>
    </div>
  );
}
