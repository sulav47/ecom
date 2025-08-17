import React from "react";
import { Separator } from "../../../../components/ui/separator";

export const NewArrivalsSection = () => {
  const footerLinks = [
    "About Us",
    "Contact",
    "FAQ",
    "Privacy Policy",
    "Terms of Service",
  ];

  return (
    <footer className="items-start justify-center flex-[0_0_auto] flex relative self-stretch w-full">
      <div className="flex-col max-w-7xl flex items-start relative flex-1 grow">
        <div className="flex flex-col items-start gap-4 sm:gap-6 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-5 py-6 sm:py-8 md:py-10 relative flex-1 self-stretch w-full grow">
          <nav className="flex flex-wrap items-center justify-center sm:justify-between gap-4 sm:gap-6 relative self-stretch w-full flex-[0_0_auto]">
            {footerLinks.map((link, index) => (
              <div
                key={index}
                className="flex flex-col items-center relative"
              >
                <div className="relative [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#757575] text-sm sm:text-base text-center tracking-[0] leading-6 cursor-pointer hover:text-foreground transition-colors whitespace-nowrap">
                  {link}
                </div>
              </div>
            ))}
          </nav>

          <Separator className="flex-[0_0_auto] relative self-stretch w-full" />

          <div className="flex flex-col items-center flex-[0_0_auto] relative self-stretch w-full">
            <div className="relative [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#757575] text-sm sm:text-base text-center tracking-[0] leading-6">
              @2024 StyleHub. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
