import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [number] = useState(Math.floor(Math.random() * 10) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");

  const checkGuess = () => {
    if (parseInt(guess, 10) === number) {
      setMessage("სწორია! 🎉");
    } else {
      setMessage("არასწორია, სცადე კიდევ.");
    }
  };

  return (
    <div>
      <Navbar />

      <h1>Welcome to My Website</h1>

      <p>
        ეს არის ჩემი პატარა Next.js საიტი. აქ შეგიძლია გაიგო ჩემზე და
        ჩემს ჰობებზე.
      </p>

      <h2>Mini Game 🎮</h2>

      <p>გამოიცანი რიცხვი 1-დან 10-მდე</p>

      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        type="number"
      />

      <button onClick={checkGuess}>Guess</button>

      <p>{message}</p>
    </div>
  );
}
