/**
 * Card2 Component (app/Component/Card2.jsx)
 *
 * An image card used for showcasing destinations or attractions.
 * Displays an image with a coloured badge overlay and a title below.
 *
 * Props:
 *  - title   : name shown below the image (e.g. "Eiffel Tower")
 *  - text    : badge text overlaid on the image (e.g. "Paris, France")
 *  - img     : image source path
 *  - bgcolor : optional background colour for the card (defaults to white)
 */
import React from "react";

const Card2 = ({ title, text, img, bgcolor }) => {
  return (
    <div className="relative bg-white shadow-lg overflow-hidden w-[150px] lg:w-[260px] h-[192px] lg:h-[222px] flex flex-col rounded-xl items-center">
      {/* Destination / attraction image */}
      <img src={img} alt={title} className="w-full h-fit" />
      {/* Title text below the image */}
      <h1 className="text-[12px] text-left font-bold">{title}</h1>
      {/* Overlay badge with green background */}
      <p className="absolute top-2 py-1 px-2 bg-[#115C2F] text-white rounded-lg text-[14px]">
        {text}
      </p>
    </div>
  );
};

export default Card2;
