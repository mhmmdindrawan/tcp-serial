"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, Plug, XCircle } from "lucide-react";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";


export default function Home() {


 
  return (
    <div
      className="w-screen h-screen flex flex-col justify-between bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      {/* Header */}
      <Header onOpenSetting={function (): void {
        throw new Error("Function not implemented.");
      } } onClose={function (): void {
        throw new Error("Function not implemented.");
      } } />

      {/* Main */}
      <Main/>

      {/* Footer */}
      <Footer connected={true} />
    </div>
  );
}
