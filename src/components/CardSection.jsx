import React from "react";
import { RiCalendar2Line, RiTimeLine } from "@remixicon/react";
import { useNavigate } from "react-router-dom";

const CardSection = ({ data }) => {

  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

      {data.map((card) => (
        <div
          key={card.id}
          className="group cursor-pointer"
          onClick={() => navigate(`/blog-details/${card.id}`)}
        >

          {/* Image */}
          <div className="overflow-hidden rounded-3xl cursor-pointer">
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-72 object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="mt-3">

            <h2 className="text-2xl font-bold leading-tight text-black">
              {card.title}
            </h2>

            {/* Date & Time */}
            <div className="flex items-center gap-6 mt-4 text-gray-600 text-sm">

              <div className="flex items-center gap-2">
                <RiCalendar2Line />
                <p>{card.date}</p>
              </div>

              <div className="flex items-center gap-2">
                <RiTimeLine />
                <p>{card.time}</p>
              </div>

            </div>

            {/* Button */}
            <button className="mt-6 px-5 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-black hover:text-white transition duration-300 cursor-pointer">
              Read more →
            </button>

          </div>

        </div>
      ))}

    </div>
  );
};

export default CardSection;