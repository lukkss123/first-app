import Navbar from "@/components/Navbar";
import Title from "@/components/Title";
import GeneralButon from "@/components/GeneralButon";

export default function Home() {
  return (
    <div>
      <Navbar />

      <Title text="Welcome to My Website" />

      <p>
        ეს არის ჩემი პატარა საიტი Next.js-ზე.
      </p>

      <GeneralButon text="Click Me" />
    </div>
  );
}