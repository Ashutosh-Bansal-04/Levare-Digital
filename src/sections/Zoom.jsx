// import React, { useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/all";
// import { useGSAP } from "@gsap/react";

// gsap.registerPlugin(ScrollTrigger);

// const Zoom = () => {
//   const clipRef = useRef(null);

//   useGSAP(() => {
//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: clipRef.current, 
//         start: "center center",
//         end: "+=800 center",
//         scrub: 0.5,
//         pin: true,
//         pinSpacing: true,
        
//       },
//     });


//     tl.to(".mask-clip-path img", {
//       scale: 2, 
//       transformOrigin: "center center",
//       ease: "power1.inOut",
//     });
//   }, []);

//   return (
//     <div id="Zoom" className="min-h-screen w-screen">
//       {/* First section content */}
//       <div className="relative mb-8 mt-36 flex flex-col items-center gap-2">
//         <h2 className="font-general text-sm uppercase md:text-[10px]">
//           Welcome To Levare Digital
//         </h2>
//         <div className="mt-5 text-center text-4xl uppercase leading-[0.8] md:text-[6rem]">
//           Disc<b>o</b>ver the World of <b>A</b>rtificial Intelligence and
//           Machine Learning
//         </div>
//         <div className="about-subtext text-center mt-4">
//           <p>Increase your business with our help</p>
//           <p>We will help you unite with new leads</p>
//         </div>
//       </div>

//       <div className="h-dvh w-screen" ref={clipRef}>
//         <div className="mask-clip-path about-image relative w-full h-full overflow-hidden">
//           {/* <img
//             src="https://assets-global.website-files.com/63ec206c5542613e2e5aa784/643312a6bc4ac122fc4e3afa_main%20home.webp"
//             alt="Background"
//             className="w-full h-full object-cover"
//           /> */}
//           <video className="w-full h-full object-cover" alt="Intro" controls autoplay src="/Intro.mp4"></video>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Zoom;

// import React, { useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";

// gsap.registerPlugin(ScrollTrigger);

// const SecondSection = () => {
//   const videoRef = useRef(null);

//   useGSAP(() => {
//     gsap.fromTo(
//       videoRef.current,
//       { scale: 0.6 }, // initial zoom-out
//       {
//         scale: 1, // zoom to full size
//         ease: "power2.out",
//         scrollTrigger: {
//           trigger: videoRef.current,
//           start: "top 20%", // animation starts when 20% scroll
//           end: "bottom top",
//           scrub: true,
//         },
//       }
//     );
//   }, []);

//   return (
//     <section
//       id="second-section"
//       className="h-screen flex items-center justify-center bg-black"
//     >
//       <video
//         ref={videoRef}
//         className="w-full h-full object-cover"
//         src="./Intro.mp4"
//         controls
//         loop
//       />
//     </section>
//   );
// };

// export default SecondSection;

// import React, { useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";

// gsap.registerPlugin(ScrollTrigger);

// const SecondSection = () => {
//   const videoRef = useRef(null);
//   const sectionRef = useRef(null);

//   useGSAP(() => {
//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         start: "top 20%",     // when section hits 20% of viewport
//         end: "+=100%",        // video stays locked for one extra viewport height
//         scrub: true,
//         pin: true,            // keeps video fixed (cinematic takeover)
//       },
//     });

//     tl.fromTo(
//       videoRef.current,
//       { scale: 0.6 },
//       { scale: 1, ease: "power2.out" }
//     );
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       id="second-section"
//       className="h-screen bg-black"
//     >
//       <video
//         ref={videoRef}
//         className="pl-50 w-[85vw] h-[85vh] object-cover"
//         src="Intro.mp4"
//         autoPlay
//         controls
//         muted
//         loop
//       />
//     </section>
//   );
// };

// export default SecondSection;

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SecondSection = () => {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  useGSAP(() => {
    // kill previous ScrollTriggers on refresh
    ScrollTrigger.getAll().forEach(t => t.kill());

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 769px)",
        isMobile: "(max-width: 768px)",
      },
      (context) => {
        const { isDesktop, isMobile } = context.conditions;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: isDesktop ? "top 20%" : "top 10%", // start earlier on mobile
            end: isDesktop ? "+=100%" : "+=80%",     // shorter pin duration for mobile
            scrub: true,
            pin: true,
          },
        });

        tl.fromTo(
          videoRef.current,
          { scale: isDesktop ? 0.6 : 0.8 }, // less zoom on mobile
          { scale: 1, ease: "power2.out" }
        );
      }
    );

    return () => mm.revert(); // cleanup on unmount
  }, []);

  return (
    <section
      ref={sectionRef}
      id="second-section"
      className="h-screen bg-black"
    >
      <video
        ref={videoRef}
        className="pl-50 w-[85vw] h-[85vh] object-cover"
        src="Intro.mp4"
        autoPlay
        controls
        muted
        loop
      />
    </section>
  );
};

export default SecondSection;
