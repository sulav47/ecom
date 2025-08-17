import React from "react";
import { Header } from "../../components/Header";
import { FeaturedProductsSection } from "./sections/FeaturedProductsSection/FeaturedProductsSection";
import { NewArrivalsSection } from "./sections/NewArrivalsSection/NewArrivalsSection";

export const StitchDesign = () => {
  return (
    <div
      className="flex flex-col items-start relative bg-white"
      data-model-id="2004:192"
    >
      <Header />
      <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] bg-white">
        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
          <FeaturedProductsSection />
          <NewArrivalsSection />
        </div>
      </div>
    </div>
  );
};
