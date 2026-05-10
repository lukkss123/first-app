import Navbar from "@/components/Navbar";
import Title from "@/components/Title";

export default function Hobbies() {
  return (
    <div>
      <Navbar />

      <Title text="My Hobbies" />

      <ul>
        <li>Programming 💻</li>
        <li>Cars 🚗</li>
        <li>Gaming 🎮</li>
      </ul>
    </div>
  );
}