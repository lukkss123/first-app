"use client"
import Navbar from "@/components/Navbar";
import Title from "@/components/Title";

export default function About() {
  return (
    <div>
      <Navbar />

      <Title text="About Me" />

      <p>
        ჩემი სახელია ლუკა. მე ვსწავლობ პროგრამირებას და მიყვარს ვებ დეველოპმენტი.
      </p>
    </div>
  );
}