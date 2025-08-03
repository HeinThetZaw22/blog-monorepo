"use client";

import React from "react";
import Container from "./container";
import Lottie from "lottie-react";
import typeAnimation from "../../public/lottie/type-lottie.json";

const Hero = () => {
  return (
    <Container>
      <div className=" py-10 flex  items-center justify-center bg-gray-50 rounded-sm">
        <Lottie animationData={typeAnimation} loop className="w-64 h-64" />
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to MaiBlog
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Sharing insights, tutorials, and stories on web development,
            programming, and life as a developer.
          </p>
        </div>
      </div>
    </Container>
  );
};

export default Hero;
