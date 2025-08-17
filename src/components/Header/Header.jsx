import { SearchIcon, ShoppingCartIcon } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

export const Header = () => {
  const navigationItems = [
    { label: "Men" },
    { label: "Women" },
    { label: "Accessories" },
  ];

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10 py-3 border-b border-[#e5e8ea] w-full bg-white">
      <div className="flex items-center gap-2 sm:gap-4">
        <img
          className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8"
          alt="StyleHub Logo"
          src="https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-4--frame-0.svg"
        />
        <div className="flex flex-col">
          <h1 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[#141414] text-base sm:text-lg leading-tight whitespace-nowrap">
            StyleHub
          </h1>
        </div>
      </div>

      <nav className="flex items-center justify-end gap-4 sm:gap-6 md:gap-8 flex-1">
        <div className="hidden md:flex items-center gap-6 lg:gap-9 h-10">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-0 [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-[#141414] text-sm leading-[21px] whitespace-nowrap hover:bg-transparent"
            >
              {item.label}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <Button variant="ghost" size="icon" className="h-auto w-auto p-0">
            <SearchIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#141414]" />
          </Button>
          <Button variant="ghost" size="icon" className="h-auto w-auto p-0">
            <ShoppingCartIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#141414]" />
          </Button>
        </div>
      </nav>
    </header>
  );
};
