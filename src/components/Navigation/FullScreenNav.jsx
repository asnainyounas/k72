import React, { useContext, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NavbarContext } from "../../context/Navcontext";

const FullScreenNav = () => {
  const fulNavlinkRef = useRef(null);
  const [navOpen, setNavOpen] = useContext(NavbarContext);
  const FullScreenRef = useRef(null);
  useGSAP(() => {
    const tl = gsap.timeline({ paused: true });

    tl.from(".stairing", {
      height: 0,
      stagger: { amount: -0.2 },
    })
      .from(fulNavlinkRef.current, { opacity: 0 })
      .from(".link", {
        rotateX: 90,
        opacity: 0,
        stagger: { amount: 0.2 },
      })
      .from(".navlink", { opacity: 0 });

    FullScreenRef.current.animation = tl;
  }, []);

  useGSAP(() => {
    const tl = FullScreenRef.current.animation;

    if (navOpen) {
      FullScreenRef.current.style.display = "block";
      tl.play(0);
    } else {
      tl.reverse().eventCallback("onReverseComplete", () => {
        FullScreenRef.current.style.display = "none";
      });
    }
  }, [navOpen]);

  return (
    <div
      ref={FullScreenRef}
      id="fullscreennav"
      className="h-screen z-50 hidden  text-white  overflow-hidden absolute w-full  "
    >
      <div className="h-screen w-full fixed bg-black">
        <div className="h-full w-full flex">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fulNavlinkRef} className="relative">
        <div className="navlink flex  items-start w-full lg:p-5 p-3  justify-between">
          <div className="">
            <div>
              <svg
                className=" m-3"
                xmlns="http://www.w3.org/2000/svg"
                width="103"
                height="44"
                viewBox="0 0 103 44"
              >
                <path
                  className=""
                  fill="white"
                  fillRule="evenodd"
                  d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                ></path>
              </svg>
            </div>
          </div>
          <div
            onClick={() => {
              setNavOpen(false);
            }}
            className="lg:h-32 h-20 w-20 lg:w-32 relative cursor-pointer"
          >
            <div className="lg:h-44 h-28 lg:w-1 w-0.5 -rotate-45 origin-top absolute bg-[#D3FD50]"></div>
            <div className="lg:h-44 h-28 lg:w-1 w-0.5 right-0 rotate-45 origin-top absolute bg-[#D3FD50]"></div>
          </div>
        </div>
        <div className="lg:py-28 pt-50">
          <div className="link origin-top relative  border-t-1 border-white">
            <h1 className="font-[font1] lg:text-[8vw] text-6xl lg:leading-[1] lg:pt-2 pt-3 text-center">
              PROJETS
            </h1>
            <div className="Movelink absolute flex text-black bg-[#D3FD50] top-0">
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative  border-t-1 border-white">
            <h1 className="font-[font1] lg:text-[8vw] text-6xl lg:leading-[1] lg:pt-2 pt-3 text-center">
              AGENCE
            </h1>
            <div className="Movelink absolute flex text-black bg-[#D3FD50] top-0">
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT SAVOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT SAVOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT SAVOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR TOUT SAVOIR
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative  border-t-1 border-white">
            <h1 className="font-[font1] lg:text-[8vw] text-6xl lg:leading-[1] lg:pt-2 pt-3 text-center">
              CONTACT
            </h1>
            <div className="Movelink absolute flex text-black bg-[#D3FD50] top-0">
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR ENVOYER UN FAX
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR ENVOYER UN FAX
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR ENVOYER UN FAX
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  POUR ENVOYER UN FAX
                </h2>
                <img
                  className="w-32 lg:h-28  h-16 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative  border-y-1 border-white">
            <h1 className="font-[font1] lg:text-[8vw] text-6xl lg:leading-[1] lg:pt-2 pt-3 text-center">
              BLOUGE
            </h1>
            <div className="Movelink absolute flex text-black bg-[#D3FD50] top-0">
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  LIER LES ARTICLES
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  LIER LES ARTICLES
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
              <div className="moveX flex  items-center">
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  LIER LES ARTICLES
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl pt-3 lg:leading-[1] lg:pt-2 text-center">
                  LIER LES ARTICLES
                </h2>
                <img
                  className="w-32 lg:h-28  h-20 lg:w-56 object-cover shrink-0 rounded-full"
                  src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
