import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Spline from '@splinetool/react-spline';
import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="hero-layout">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7 w-200">
            <div className="hero-text">
              <h1>
                AI Solution that
                <br />
                <span className="flex slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt="person"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <br />
              <h1>while you sleep</h1>
              {/* <h1>that Deliver Results</h1> */}
            </div>

            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              We integrate powerful, tailor-made automation that helps you scale effortlessly, convert more leads, and drive more revenue — all without lifting a finger
            </p>

            <Button
              text="Book a Demo"
              className="md:w-80 md:h-16 w-60 h-12"
              id="counter"
            />
          </div>
        </header>

        {/* RIGHT: 3D Model or Visual */}
        <Spline scene="https://prod.spline.design/qsd-r69h0m6dObyO/scene.splinecode" />
 
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;

// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import Spline from "@splinetool/react-spline";
// import AnimatedCounter from "../components/AnimatedCounter";
// import Button from "../components/Button";
// import { words } from "../constants";
// import { useEffect, useRef } from "react";

// const Hero = () => {
//   const wrapperRef = useRef(null);
//   const slideRef = useRef(null);

//   useGSAP(() => {
//   const wrapper = wrapperRef.current;
//   const slide = slideRef.current;

//   if (!wrapper || !slide) return;

//   // Detect tallest line dynamically
//   let maxHeight = 0;
//   Array.from(wrapper.children).forEach((child) => {
//     maxHeight = Math.max(maxHeight, child.offsetHeight);
//   });

//   slide.style.height = `${maxHeight}px`;

//   const totalSlides = wrapper.children.length;
//   const tl = gsap.timeline({ repeat: -1 });

//   for (let i = 0; i < totalSlides; i++) {
//     // Pause on current line
//     tl.to({}, { duration: 3 });

//     // Scroll to next line
//     tl.to(wrapper, {
//       y: -(i + 1) * maxHeight,
//       duration: 0.25,       // very fast scroll
//       ease: "power1.out",   // fast but smooth
//       onComplete: () => {
//         // Snap to integer px to avoid blurry rendering
//         wrapper.style.transform = `translateY(${-(i + 1) * maxHeight}px)`;
//       },
//     });
//   }

//   // Reset instantly after last line
//   tl.set(wrapper, { y: 0 });
// });
  




//   return (
//     <section id="hero" className="relative overflow-hidden">
//       <div className="absolute top-0 left-0 z-10">
//         <img src="/images/bg.png" alt="" />
//       </div>

//       <div className="hero-layout">
//         {/* LEFT: Hero Content */}
//         <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
//           <div className="flex flex-col gap-7 w-200">
//             <div className="hero-text">
//               <h1>
//                 AI Solution that
//                 <br />
//                 {/* Outer container (dynamic height set by JS) */}
//                 <span
//                   ref={slideRef}
//                   className="slide overflow-hidden inline-block"
//                 >
//                   {/* Wrapper to slide words vertically */}
//                   <span ref={wrapperRef} className="wrapper flex flex-col">
//                     {words.map((word, index) => (
//                       <span
//                         key={index}
//                         className="flex items-center justify-start gap-2"
//                         // style={{ marginBottom: "2rem" }} 
//                       >
//                         <img
//                           src={word.imgPath}
//                           alt="person"
//                           className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
//                         />
//                         <span>{word.text}</span>
//                       </span>
//                     ))}
//                   </span>
//                 </span>
//               </h1>
//               <br />
//               <h1>while you sleep</h1>
//             </div>

//             <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
//               We integrate powerful, tailor-made automation that helps you scale
//               effortlessly, convert more leads, and drive more revenue — all
//               without lifting a finger
//             </p>

//             <Button
//               text="Book a Demo"
//               className="md:w-80 md:h-16 w-60 h-12"
//               id="counter"
//             />
//           </div>
//         </header>

//         {/* RIGHT: 3D Model or Visual */}
//         <Spline scene="https://prod.spline.design/qsd-r69h0m6dObyO/scene.splinecode" />
//       </div>

//       <AnimatedCounter />
//     </section>
//   );
// };

// export default Hero;


