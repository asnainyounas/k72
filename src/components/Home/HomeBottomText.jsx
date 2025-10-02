import React from "react";
import { Link, useNavigate } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font1] flex items-center justify-center gap-2 ">
      <p className="absolute lg:w-[17vw] lg:right-20 right-0 bottom-28  lg:bottom-72 font-[font1] lg:text-lg text-xs lg:leading-relaxed leading-tight">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        K72 est une agence qui pense chaque action pour nourrir la marque.
        Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée
        l’étincelle pour générer de l’émotion. Pour assurer une relation
        honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui
        doit être fait.
      </p>
      <div className="border-2 border-white hover:border-[#D3FD50] hover:text-[#D3FD50] inline-flex items-center px-6 lg:px-14 py-1 rounded-full uppercase">
        <Link className="text-[6vw] leading-none" to="/projects">
          Projects
        </Link>
      </div>
      <div className="border-2 border-white hover:border-[#D3FD50] hover:text-[#D3FD50] inline-flex items-center px-6 lg:px-14 py-1 rounded-full uppercase">
        <Link className="text-[6vw] leading-none" to="/agence">
          agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
