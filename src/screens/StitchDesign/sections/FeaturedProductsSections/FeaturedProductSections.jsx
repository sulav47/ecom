import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const featuredProducts = [
  {
    name: "Classic White Tee",
    price: "$25",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0.png",
  },
  {
    name: "Slim Fit Jeans",
    price: "$60",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-1.png",
  },
  {
    name: "Leather Jacket",
    price: "$150",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-2.png",
  },
  {
    name: "Summer Dress",
    price: "$45",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-3.png",
  },
  {
    name: "Casual Sneakers",
    price: "$80",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-4.png",
  },
  {
    name: "Stylish Handbag",
    price: "$120",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-5.png",
  },
];

const newArrivals = [
  {
    name: "Striped Polo Shirt",
    price: "$40",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-6.png",
  },
  {
    name: "Chino Pants",
    price: "$55",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-7.png",
  },
  {
    name: "Denim Skirt",
    price: "$35",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-8.png",
  },
  {
    name: "Ankle Boots",
    price: "$90",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-9.png",
  },
  {
    name: "Crossbody Bag",
    price: "$70",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-10.png",
  },
  {
    name: "Sunglasses",
    price: "$50",
    image: "https://c.animaapp.com/mefn4u3et6Q2DH/img/depth-7--frame-0-11.png",
  },
];

export const FeaturedProductsSection = () => {
  return (
    <section className="flex items-start justify-center px-4 sm:px-6 md:px-8 lg:px-16 xl:px-40 py-5 flex-1 grow w-full">
      <div className="flex flex-col max-w-7xl items-start flex-1 grow">
        <div className="flex flex-col items-start pt-5 pb-3 px-2 sm:px-4 w-full">
          <h2 className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[#141414] text-lg sm:text-xl md:text-[22px] tracking-[0] leading-7">
            Featured Products
          </h2>
        </div>

        <div className="flex flex-col items-start gap-4 sm:gap-6 p-2 sm:p-4 w-full">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6 w-full">
            {featuredProducts.map((product, index) => (
              <Card
                key={`featured-${index}`}
                className="w-full border-none shadow-none bg-transparent"
              >
                <CardContent className="flex flex-col items-start gap-2 sm:gap-3 pt-0 pb-3 px-0">
                  <div
                    className="w-full aspect-[4/5] rounded-lg"
                    style={{
                      background: `url(${product.image}) 50% 50% / cover`,
                    }}
                  />
                  <div className="flex flex-col items-start w-full">
                    <div className="flex flex-col items-start w-full">
                      <h3 className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-[#141414] text-sm sm:text-base tracking-[0] leading-6 line-clamp-2">
                        {product.name}
                      </h3>
                    </div>
                    <div className="flex flex-col items-start w-full">
                      <p className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#757575] text-sm tracking-[0] leading-[21px]">
                        {product.price}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start pt-5 pb-3 px-2 sm:px-4 w-full">
          <h2 className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-bold text-[#141414] text-lg sm:text-xl md:text-[22px] tracking-[0] leading-7">
            New Arrivals
          </h2>
        </div>

        <div className="flex flex-col items-start gap-4 sm:gap-6 p-2 sm:p-4 w-full">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6 w-full">
            {newArrivals.map((product, index) => (
              <Card
                key={`arrivals-${index}`}
                className="w-full border-none shadow-none bg-transparent"
              >
                <CardContent className="flex flex-col items-start gap-2 sm:gap-3 pt-0 pb-3 px-0">
                  <div
                    className="w-full aspect-[4/5] rounded-lg"
                    style={{
                      background: `url(${product.image}) 50% 50% / cover`,
                    }}
                  />
                  <div className="flex flex-col items-start w-full">
                    <div className="flex flex-col items-start w-full">
                      <h3 className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-[#141414] text-sm sm:text-base tracking-[0] leading-6 line-clamp-2">
                        {product.name}
                      </h3>
                    </div>
                    <div className="flex flex-col items-start w-full">
                      <p className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#757575] text-sm tracking-[0] leading-[21px]">
                        {product.price}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
