/**
 * Card1 Component (app/Component/Card1.jsx)
 *
 * A small stat/feature card used on the home page to highlight
 * the four main sections of the app (Countries, Attractions, Weather, Currency).
 *
 * Props:
 *  - title   : card heading text (e.g. "Countries")
 *  - text    : short description (e.g. "Explore 250+ countries")
 *  - img     : a React node (icon component) displayed inside the coloured circle
 *  - bgcolor : background colour for the icon circle (e.g. "blue", "orange")
 */
import React from "react";

const Card1 = ({ title, text, img, bgcolor }) => {
  return (
    <div className="bg-white shadow-lg w-[150px] lg:w-[260px] h-[192px] lg:h-[172px] flex flex-col rounded-xl justify-center items-center">
      {/* Coloured circle containing the icon */}
      <div
        className="text-white p-3 mb-2 shadow-lg rounded-xl"
        style={{ background: bgcolor }}
      >
        {img}
      </div>
      {/* Card title */}
      <h1 className="text-[18px] font-bold">{title}</h1>
      {/* Short description */}
      <p className="text-[14px]">{text}</p>
    </div>
  );
};

export default Card1;
