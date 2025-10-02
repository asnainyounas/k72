import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font2]  text-center mt-90 lg:mt-0">
      <div className="lg:text-[9vw] text-[13vw] uppercase lg:leading-[9vw] leading-[10vw] flex items-center justify-self-center">
        L'étincelle
      </div>
      <div className="lg:text-[9vw] text-[13vw] uppercase lg:leading-[9vw] leading-[10vw] flex items-center justify-self-center">
        qui
        <div className="h-[8vw] w-[19vw] rounded-full overflow-hidden -mt-5">
          <Video />
        </div>
        génère
      </div>
      <div className="lg:text-[9vw] text-[13vw] uppercase lg:leading-[9vw] leading-[10vw] flex items-center justify-self-center">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
