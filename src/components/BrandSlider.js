import React from "react";
import cardtemimg1 from "../assets/images/cl-1.png"
import cardtemimg2 from "../assets/images/cl-2.png"
import cardtemimg3 from "../assets/images/cl-3.png"
import cardtemimg4 from "../assets/images/cl-4.png"
import cardtemimg5 from "../assets/images/cl-5.png"


const BrandSlider = () => {
  // Dummy brand images
  const brands = [
    { id: 1, img: cardtemimg1 },
    { id: 2, img: cardtemimg2 },
    { id: 3, img: cardtemimg3 },
    { id: 4, img: cardtemimg4 },
    { id: 5, img: cardtemimg5 },
    { id: 6, img: cardtemimg4 },
    { id: 7, img: cardtemimg3 },
    { id: 8, img: cardtemimg2 },
    { id: 9, img: cardtemimg1 },
    { id: 10, img: cardtemimg5 },

    
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Trusted by Ambitious <span className="text-st">Companies</span> Across India</h2>
        <div className="overflow-hidden mb-2 mt-4">
          <div className="d-inline-flex gap-3 animate-marquee">
            {brands.map((brand) => (
              <img
                key={brand.id}
                src={brand.img}
                className="rounded shadow gal-i"
                alt={`Brand ${brand.id}`}
                style={{ cursor: "pointer", width:'200px', height:'70px'}}
              />
            ))}
          </div>
        </div>
      </div>
    </section>

  );
};

export default BrandSlider;
