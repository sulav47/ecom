import { SearchIcon, ShoppingCartIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

export const HeroSection = () => {
  const navigationItems = [
    { label: "Men" },
    { label: "Women" },
    { label: "Accessories" },
  ];

  return (
    <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] bg-white">
      {/* Navigation Header */}
      <header className="flex items-center justify-between px-10 py-3 border-b border-[#e5e8ea] w-full">
        <div className="flex items-center gap-4">
          <img
            className="flex-shrink-0"
            alt="Depth frame"
            src="https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-4--frame-0.svg"
          />
          <div className="flex flex-col">
            <h1 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[#141414] text-lg leading-[23px] whitespace-nowrap">
              StyleHub
            </h1>
          </div>
        </div>

        <nav className="flex items-center justify-end gap-8 flex-1">
          <div className="flex items-center gap-9 h-10">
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

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="h-auto w-auto p-0">
              <SearchIcon className="w-5 h-5 text-[#141414]" />
            </Button>
            <Button variant="ghost" size="icon" className="h-auto w-auto p-0">
              <ShoppingCartIcon className="w-5 h-5 text-[#141414]" />
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Banner */}
      <div className="flex items-start justify-center px-40 py-5 flex-1 grow w-full">
        <div className="flex flex-col max-w-[960px] items-start flex-1 grow">
          <div className="flex flex-col items-start w-full">
            <div className="flex flex-col items-start p-4 flex-1 grow w-full">
              <div className="relative w-full h-[480px] rounded-lg overflow-hidden bg-[linear-gradient(90deg,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.4)_100%),url(https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-6--frame-0.png)_50%_50%_/_cover] flex items-center justify-center">
                <div className="flex flex-col items-center gap-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <h1 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-extrabold text-white text-5xl tracking-[-2.00px] leading-[60px]">
                      Elevate Your Style
                    </h1>
                    <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-white text-base tracking-[0] leading-6">
                      Discover the latest trends and timeless classics in fashion.
                    </p>
                  </div>
                  
                  <Button className="min-w-[84px] max-w-[480px] h-12 bg-[#141414] hover:bg-[#141414]/90 rounded-lg">
                    <span className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-white text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                      Shop Now
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
