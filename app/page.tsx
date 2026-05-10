'use client';
import Footer from "@/components/Footer";
import GeneralButon from "@/components/GeneralButon";
import Navbar from "@/components/Navbar";
import Title from "@/components/Title";
import StudentCard from "@/components/StudentCard";
import About from "@/components/About";
import Home from "@/components/Home";
import App from "@/components/App";
import { useState } from "react"; 


export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center p-6">
        <Title text="Welcome" />

        <div className="mt-6 flex flex-col gap-4 w-full max-w-xs">
          <GeneralButon text="Button 1" />
          <GeneralButon text="Button 2" />
          <GeneralButon text="Button 3" />
        </div>
      </main>

      <Footer />
    </div>
  );
}