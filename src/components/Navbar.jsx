import React, { useState, useEffect, useRef } from 'react';

// ================= HERO PROFILE AVATAR IMPORTS =================
import avatar1 from '../assets/people/avatar1.png';
import avatar2 from '../assets/people/avatar2.png';
import avatar3 from '../assets/people/avatar3.png';
import avatar4 from '../assets/people/avatar4.png';
import avatar5 from '../assets/people/avatar5.png';
import avatar6 from '../assets/people/avatar6.png';
import avatar7 from '../assets/people/avatar7.png';
import avatar8 from '../assets/people/avatar8.png';

// ================= TESTIMONIALS AVATAR IMPORTS =================
import avatar263 from '../assets/people/Ellipse 263.png'; 
import avatar264 from '../assets/people/Ellipse 264.png'; 
import avatar265 from '../assets/people/Ellipse 265.png'; 
import avatar266 from '../assets/people/Ellipse 266.png'; 
import avatar267 from '../assets/people/Ellipse 267.png'; 
import avatar268 from '../assets/people/Ellipse 268.png'; 
import avatar269 from '../assets/people/Ellipse 269.png'; 
import avatar270 from '../assets/people/Ellipse 270.png'; 

// ================= LAYOUT GRAPHICS & IMAGE IMPORTS =================
import featuresMeeting from '../assets/featuresMeeting.png';
import featuresWorking from '../assets/featuresWorking.png'; 
import badgeAsset from '../assets/Rectangle 661.png';

// ================= FIGMA NATIVE VECTOR SHAPE IMPORTS =================
import underlineAsset from '../assets/Vector 5.svg';
import coralSquiggle from '../assets/Vector 2510.svg';
import blackSquiggle from '../assets/Vector 2511.svg';
import purpleShape from '../assets/Ellipse 736.svg';
import polygonShape from '../assets/Polygon 3.svg'; 
import polygonOne from '../assets/Polygon 1.svg'; 
import polygonTwo from '../assets/Polygon 2.svg'; 
import wavyLine from '../assets/Vector 4.svg'; 
import wavyLineTwo from '../assets/Vector 2516.svg';

// ================= FOOTER EXCLUSIVE NATIVE FIGMA SHAPES =================
import purpleShapeFooter from '../assets/Ellipse 739.svg'; 
import redArrowLeft from '../assets/Vector 2518.svg';  
import redArrowRight from '../assets/Vector 2519.svg'; 

// ================= INTERNAL COMPONENT: HEADER MENU =================
const Nav = () => {
  return (
    <nav className="w-full max-w-[1920px] h-[100px] mx-auto px-6 md:px-20 flex items-center justify-between bg-white border-b border-gray-50 relative z-50">
      {/* Left: Logo */}
      <div className="text-[28px] font-normal leading-[46px] text-black cursor-pointer tracking-normal font-sans hover:scale-105 transition-transform duration-300">
        Elementum
      </div>

      {/* Center: Navigation Links */}
      <div className="hidden md:flex items-center gap-x-10 text-sm font-medium text-black">
        {['Home', 'Studio', 'Services', 'Contact', 'FAQs'].map((link, idx) => (
          <a 
            key={idx}
            href={`#${link.toLowerCase()}`} 
            className="hover:text-gray-500 transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-black hover:after:w-full after:transition-all after:duration-300"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Right: Minimalist Hamburger Menu */}
      <button className="flex flex-col justify-between w-7 h-3 cursor-pointer group" aria-label="Open Menu">
        <span className="w-full h-[1.5px] bg-black transition-all duration-300 group-hover:translate-y-[2px] group-hover:rotate-12 group-hover:scale-y-125"></span>
        <span className="w-full h-[1.5px] bg-black transition-all duration-300 group-hover:-translate-y-[2px] group-hover:-rotate-12 group-hover:scale-y-125"></span>
      </button>
    </nav>
  );
};

// ================= INTERNAL COMPONENT: HERO MAIN =================
const Hero = ({ isMounted }) => {
  const avatars = [
    { id: 1, src: avatar1, position: 'left-[2%] top-[140px] z-10', anim: 'animate-float-v1' }, 
    { id: 2, src: avatar2, position: 'left-[7%] top-[15px] z-20', anim: 'animate-float-v2' }, 
    { id: 3, src: avatar3, position: 'left-[26%] top-[0px] z-10', anim: 'animate-float-v3' }, 
    { id: 4, src: avatar4, position: 'left-[40%] top-[140px] z-10', anim: 'animate-float-v4' }, 
    { id: 5, src: avatar5, position: 'left-[55%] top-[15px] z-10', anim: 'animate-float-v1' }, 
    { id: 6, src: avatar6, position: 'left-[60%] top-[140px] z-20', anim: 'animate-float-v2' }, 
    { id: 7, src: avatar7, position: 'left-[76%] top-[0px] z-10', anim: 'animate-float-v3' }, 
    { id: 8, src: avatar8, position: 'left-[88%] top-[120px] z-10', anim: 'animate-float-v4' }, 
  ];

  return (
    <section className="w-full max-w-[1920px] mx-auto bg-white relative flex flex-col items-center justify-start pt-[143px] pb-24 overflow-hidden">
      
      {/* LEFT SIDE DESIGNED LINES */}
      <div className={`absolute left-[-0.5%] top-[330px] w-[65px] h-[240px] hidden xl:block pointer-events-none z-20 transition-all duration-1000 delay-500 origin-left ${isMounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
        <img src={coralSquiggle} alt="" className="absolute inset-0 w-full h-full object-contain mix-blend-multiply" />
        <img src={blackSquiggle} alt="" className="absolute inset-0 w-full h-full object-contain top-[5px] left-[40px]" />
      </div>

      {/* RIGHT SIDE FLOATING PURPLE ACCENT */}
      <img 
        src={purpleShape} 
        alt="" 
        className={`absolute right-[9%] top-[310px] w-[80px] hidden lg:block pointer-events-none z-20 transition-all duration-1000 delay-700 origin-right ${isMounted ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} 
      />

      <div className="h-0 w-full block shrink-0"></div>
      
      {/* Core Wording Envelope */}
      <div className="w-full max-w-[1332px] h-[477px] flex flex-col items-center justify-start text-center px-4 relative z-30">
        <h1 className={`w-full text-center text-4xl md:text-7xl lg:text-[100px] lg:leading-[126px] font-bold tracking-tight text-black m-0 transition-all duration-1000 transform ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          The{' '}
          <span className="relative inline-block px-1">
            thinkers and
            <img 
              src={underlineAsset} 
              alt="" 
              className={`absolute left-0 bottom-[-29px] w-[100%] pointer-events-none max-w-none transition-all duration-1000 delay-500 origin-left ${isMounted ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`} 
            />
          </span>{' '}
          <br className="hidden md:block" />
          doers were{' '}
          <span className="inline-block font-bold">
            ch
            <span className="relative inline-block">
              <span className={`absolute left-[-6px] -right-6 top-[12%] bottom-[6%] bg-pastelPink rounded-full transform -rotate-1 transition-all duration-700 delay-300 origin-center ${isMounted ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}></span>
              <span className="relative z-10">anging</span>
            </span>
          </span>{' '}
          <br className="hidden md:block" />
          the{' '}
          <span className="bg-pastelMint text-black px-6 py-1 rounded-full inline-block mx-1 font-bold shadow-sm hover:scale-105 transition-transform duration-300">
            status
          </span>{' '}
          Quo with
        </h1>

        <p className={`w-full text-center text-sm md:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal transition-all duration-1000 delay-300 ${isMounted ? 'opacity-80 translate-y-0' : 'opacity-0 translate-y-4'} mt-8`}>
          We are a team of strategists, designers communicators, researchers. Togeather, <br className="hidden md:block" />
          we belive that progress only hghhappens when you refuse to play things safe.
        </p>
      </div>

      {/* TEAM AVATAR ROW CONTAINER */}
      <div className={`relative w-full max-w-[1844px] h-[360px] mt-[170px] mx-auto pointer-events-none transition-all duration-1000 delay-500 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
        {avatars.map((avatar) => (
          <div
            key={avatar.id}
            className={`absolute ${avatar.position} ${avatar.anim} w-[110px] h-[110px] md:w-[150px] md:h-[150px] lg:w-[185px] lg:h-[185px] rounded-full overflow-hidden border-4 border-white bg-white shadow-sm hover:scale-110 hover:shadow-xl hover:z-50 transition-all duration-300 pointer-events-auto cursor-pointer`}
          >
            <img
              src={avatar.src}
              alt="Team Member Profile Layout"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

    </section>
  );
};

// ================= INTERNAL COMPONENT: FEATURES SPRINT =================
const Features = () => {
  return (
    <section className="w-full max-w-[1920px] mx-auto bg-white relative pt-8 md:pt-16 pb-24 lg:pb-36 overflow-hidden">
      
      {/* RADIAL GLOW */}
      <div 
        className="absolute left-[20%] md:left-[35%] top-[-80px] w-[500px] h-[500px] pointer-events-none z-0 opacity-95 animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle at center, rgba(235, 25, 25, 0.28) 0%, rgba(245, 10, 10, 0.10) 45%, transparent 70%)'
        }}
      />

      {/* WAVY LINE */}
      <img 
        src={wavyLine} 
        alt="" 
        className="absolute left-[57%] top-[290px] -translate-x-1/2 w-full max-w-[1599px] h-auto pointer-events-none select-none z-10 hidden md:block opacity-60"
      />

      {/* OUTER CONTENT ENVELOPE */}
      <div className="w-full max-w-[1332px] mx-auto px-6 md:px-12 relative z-20 flex flex-col gap-28 md:gap-36">
        
        {/* ================= BLOCK 1: TEXT LEFT / IMAGE RIGHT ================= */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-8 hover:scale-[1.005] transition-transform duration-500">
          
          <div className="w-full md:max-w-[737px] flex flex-col items-start text-left flex-1">
            <h2 className="w-full text-4xl sm:text-5xl lg:text-[56px] lg:leading-[72px] font-bold tracking-tight text-black m-0">
              <span className="relative inline-block group">
                Tomorrow should
                <img src={underlineAsset} alt="" className="absolute left-0 bottom-[-10px] w-[56%] pointer-events-none max-w-none origin-left group-hover:scale-x-105 transition-transform duration-500" />
              </span>
              <br />
              be better than{' '}
              <span className="bg-pastelMint text-black px-6 py-1 rounded-full inline-block font-bold">
                today
              </span>
            </h2>
            
            <p className="text-gray-700 text-base sm:text-lg lg:text-[18px] lg:leading-[28px] font-normal mt-8 max-w-[660px]">
              We are a team of strategists, designers communicators, researchers.{' '}
              <br className="hidden sm:block" />
              Togeather, we belive that progress only happens when you refuse{' '}
              <br className="hidden sm:block" />
              to play things safe.
            </p>

            <div className="mt-10 flex items-center justify-start gap-3 cursor-pointer group">
              <span className="text-black font-bold text-sm sm:text-base tracking-wide transition-colors group-hover:text-gray-500 shrink-0">
                Read more
              </span>
              <div className="flex items-center justify-start relative w-48 transition-transform group-hover:translate-x-3 duration-300">
                <div className="w-full h-[1.5px] bg-black"></div>
                <span className="absolute right-0 text-black font-normal scale-y-125 translate-x-[2px] text-xs select-none">＞</span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-auto flex justify-center md:justify-end flex-1">
            <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] flex items-center justify-center shrink-0 group">
              <img 
                src={polygonShape} 
                alt="" 
                className="absolute top-[10px] right-[-48px] w-[180px] sm:w-[230px] lg:w-[274px] lg:h-[267px] z-0 pointer-events-none select-none transition-transform duration-700 group-hover:rotate-[40deg]"
                style={{ transform: 'rotate(32.03deg)' }}
              />
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl bg-gray-100 relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
                <img src={featuresMeeting} alt="Team collaboration meeting overview" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

        </div>

        {/* ================= BLOCK 2: IMAGE LEFT / TEXT RIGHT ================= */}
        <div className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-8 hover:scale-[1.005] transition-transform duration-500">
          
          <div className="w-full md:w-auto flex justify-center md:justify-start flex-1 group">
            <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] flex items-center justify-center shrink-0 md:-translate-x-6 lg:-translate-x-12 transition-transform">
              
              {/* Top-Left Triangle Asset (Polygon 2) */}
              <img 
                src={polygonTwo} 
                alt="" 
                className="absolute top-[-25px] left-[-25px] sm:top-[-40px] sm:left-[-35px] lg:top-[-55px] lg:left-[-45px] w-[140px] sm:w-[190px] lg:w-[230px] h-auto z-0 pointer-events-none select-none transition-transform duration-500 group-hover:-translate-y-2 group-hover:-translate-x-2"
              />
              
              {/* Perfect Circular Image Frame */}
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100 relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
                <img src={featuresWorking} alt="Deep work design sprint workspace" className="w-full h-full object-cover" />
              </div>

              {/* Bottom-Right Triangle Asset (Polygon 1) */}
              <img 
                src={polygonOne} 
                alt="" 
                className="absolute bottom-[-50px] left-[50px] sm:bottom-[-70px] sm:left-[145px] lg:bottom-[-90px] lg:left-[230px] w-[120px] sm:w-[180px] lg:w-[220px] lg:h-[267px] z-20 pointer-events-none select-none transition-transform duration-500 group-hover:translate-y-3 group-hover:translate-x-1"
              />

            </div>
          </div>

          <div className="w-full md:max-w-[737px] flex flex-col items-start text-left flex-1">
            <h2 className="w-full text-4xl sm:text-5xl lg:text-[56px] lg:leading-[72px] font-bold tracking-tight text-black m-0">
              <span className="bg-pastelMint text-black px-6 py-1 rounded-full inline-block font-bold shadow-sm hover:scale-105 transition-transform duration-300">
                See
              </span>{' '}
              how we can <br />
              help you{' '}
              <span className="relative inline-block group">
                progress
                <img src={underlineAsset} alt="" className="absolute left-0 bottom-[-10px] w-full pointer-events-none max-w-none origin-left group-hover:scale-x-105 transition-transform duration-500" />
              </span>
            </h2>
            
            <p className="text-gray-700 text-base sm:text-lg lg:text-[18px] lg:leading-[28px] font-normal mt-8 max-w-[660px]">
              We add a layer of fearless insights and action that allows change makers{' '}
              <br className="hidden sm:block" />
              to accelerate their progress in areas such as brand, design, digital,{' '}
              <br className="hidden sm:block" />
              comms and social research.
            </p>

            <div className="mt-10 flex items-center justify-start gap-3 cursor-pointer group">
              <span className="text-black font-bold text-sm sm:text-base tracking-wide transition-colors group-hover:text-gray-500 shrink-0">
                Read more
              </span>
              <div className="flex items-center justify-start relative w-48 transition-transform group-hover:translate-x-3 duration-300">
                <div className="w-full h-[1.5px] bg-black"></div>
                <span className="absolute right-0 text-black font-normal scale-y-125 translate-x-[2px] text-xs select-none">＞</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

// ================= INTERNAL COMPONENT: SERVICE OFFERINGS =================
const Offerings = () => {
  const offeringsData = [
    {
      id: 1,
      meta: <>Office of multiple<br />interest content</>,
      title: "Colaborative & partnership"
    },
    {
      id: 2,
      meta: <>The hanger US Air force<br />digital experimental</>,
      title: "We talk about our weight"
    },
    {
      id: 3,
      meta: <>Delta faucet content,<br />social, digital</>,
      title: (
        <span>
          Piloting digital{' '}
          <span className="relative inline-block group/badge">
            <span className="relative z-10">confidence</span>
            <img 
              src={badgeAsset} 
              alt="" 
              className="absolute left-[48px] top-18 -translate-y-[45%] w-[120px] h-[120px] max-w-none pointer-events-none select-none z-0 animate-spin-slow transition-transform group-hover/badge:scale-105" 
            />
          </span>
        </span>
      )
    }
  ];

  return (
    <section className="w-full max-w-[1920px] mx-auto bg-white relative py-20 lg:py-32 overflow-hidden">
      
      {/* BACKGROUND WAVY LINE LAYER */}
      <img 
        src={wavyLineTwo} 
        alt="" 
        className="absolute top-[-200px] right-0 w-full max-w-[650px] h-auto pointer-events-none select-none z-10 hidden md:block opacity-40"
      />

      <div className="w-full max-w-[1332px] mx-auto px-6 md:px-12 relative z-20">
        
        {/* SECTION HEADLINE */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-4xl sm:text-5xl lg:text-[90px] lg:leading-[72px] font-bold tracking-tight text-black m-0">
            What we{' '}
            <span className="bg-pastelMint text-black px-6 py-1 rounded-full inline-block font-bold shadow-sm hover:scale-105 transition-transform duration-300">
              can
            </span>
            <br />
            <span className="relative inline-block mt-2">
              offer
              <img src={underlineAsset} alt="" className="absolute left-0 bottom-[-22px] w-full pointer-events-none max-w-none" />
            </span>{' '}
            you!
          </h2>
        </div>

        {/* OFFERINGS LIST TABLE */}
        <div className="w-full flex flex-col border-t border-gray-200">
          {offeringsData.map((item) => (
            <div 
              key={item.id} 
              className="w-full border-b border-gray-200 py-8 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-12 group cursor-pointer transition-all duration-300 hover:bg-gray-50/70 px-2"
            >
              
              {/* Left Column: Meta Subtext Label */}
              <div className="w-full md:w-[260px] md:mr-16 shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                <p className="text-gray-600 text-sm sm:text-base font-normal leading-relaxed m-0">
                  {item.meta}
                </p>
              </div>

              {/* Center Column: Core Feature Heading Text */}
              <div className="flex-1 transition-transform duration-300 group-hover:translate-x-2">
                <h3 className="text-2xl sm:text-3xl lg:text-[50px] lg:leading-[44px] font-medium text-black tracking-tight m-0 group-hover:text-gray-700 transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Right Column: Sleek Custom Vector Line Arrow */}
              <div className="shrink-0 flex items-center justify-end w-16 md:w-24 relative overflow-hidden">
                <div className="w-full h-[1.5px] bg-black transform translate-x-4 transition-transform duration-300 group-hover:translate-x-0"></div>
                <span className="text-black font-normal scale-y-125 translate-x-[1px] text-xs select-none transition-transform duration-300 group-hover:translate-x-1">＞</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// ================= INTERNAL COMPONENT: TESTIMONIALS SLIDER =================
const Testimonials = () => {
  return (
    <section className="w-full max-w-[1920px] mx-auto bg-white relative py-20 lg:py-32 overflow-hidden">
      <div className="w-full max-w-[1332px] mx-auto px-6 md:px-12 relative z-20 flex flex-col items-center">
        
        {/* SECTION HEADLINE */}
        <div className="text-center mb-16 relative z-30">
          <h2 className="text-4xl sm:text-5xl lg:text-[60px] lg:leading-[68px] font-bold tracking-tight text-black m-0">
            <span className="bg-pastelMint text-black px-6 py-1 rounded-full inline-block font-bold">
              What
            </span>{' '}
            our customer
            <br />
            says{' '}
            <span className="relative inline-block mt-2">
              About Us
              <img src={underlineAsset} alt="" className="absolute left-0 bottom-[-12px] w-full pointer-events-none max-w-none" />
            </span>
          </h2>
        </div>

        {/* LAYOUT WRAPPER FOR CARD & FLOATING IMAGES */}
        <div className="w-full max-w-[1150px] relative flex justify-center items-center min-h-[450px] px-4">
          
          {/* LEFT SIDE AVATARS */}
          <img 
            src={avatar263} 
            alt="Customer" 
            className="absolute hidden lg:block w-[125px] h-[123px] rounded-full object-cover left-[10px] top-[10px] pointer-events-none select-none shadow-sm animate-float-v2"
          />
          <img 
            src={avatar266} 
            alt="Customer" 
            className="absolute hidden lg:block w-[74px] h-[74px] rounded-full object-cover left-[-100px] top-[180px] pointer-events-none select-none shadow-sm animate-float-v4"
          />
          <img 
            src={avatar268} 
            alt="Customer" 
            className="absolute hidden lg:block w-[200px] h-[200px] rounded-full object-cover left-[60px] top-[220px] pointer-events-none select-none shadow-md z-30 animate-float-v1"
          />
          <img 
            src={avatar267} 
            alt="Customer" 
            className="absolute hidden lg:block w-[100px] h-[100px] rounded-full object-cover left-[-150px] bottom-[-5px] pointer-events-none select-none shadow-sm animate-float-v3"
          />

          {/* CENTRAL TESTIMONIAL QUOTE CARD */}
          <div className="w-full max-w-[600px] bg-[#F4F9F6] rounded-[32px] px-8 py-8 md:px-14 md:py-10 flex flex-col items-center justify-center relative z-20 shadow-md hover:shadow-xl transition-shadow duration-500 shrink-0">
            <span className="absolute left-20 top-[-0px] text-[#D0E2D9] text-[120px] font-serif select-none pointer-events-none leading-none z-0 opacity-90">
              “
            </span>
            <p className="relative z-10 text-gray-700 text-sm sm:text-base lg:text-[16px] lg:leading-[28px] font-normal text-center m-0 max-w-[680px]">
              Elementum delivered the site with inthe timeline
              <br className="hidden sm:block" />
              as they requested. Inthe end, the client found a 50%
              <br className="hidden sm:block" />
              increase in traffic with in days since its launch. They
              <br className="hidden sm:block" />
              also had an impressive ability to use technologies that
              <br className="hidden sm:block" />
              the company hasn't used, which have also proved to
              <br className="hidden sm:block" />
              be easy to use and reliable
            </p>
            <span className="absolute right-38 bottom-[-45px] text-[#D0E2D9] text-[120px] font-serif select-none pointer-events-none leading-none z-0 opacity-90">
              ”
            </span>
          </div>

          {/* RIGHT SIDE AVATARS */}
          <img 
            src={avatar270} 
            alt="Customer" 
            className="absolute hidden lg:block w-[146px] h-[146px] rounded-full object-cover right-[-50px] top-[20px] pointer-events-none select-none shadow-md animate-float-v3"
          />
          <img 
            src={avatar264} 
            alt="Customer" 
            className="absolute hidden lg:block w-[56px] h-[56px] rounded-full object-cover right-[140px] top-[140px] pointer-events-none select-none shadow-sm animate-float-v1"
          />
          <img 
            src={avatar265} 
            alt="Customer" 
            className="absolute hidden lg:block w-[68px] h-[68px] rounded-full object-cover right-[110px] top-[230px] pointer-events-none select-none shadow-sm animate-float-v4"
          />
          <img 
            src={avatar269} 
            alt="Customer" 
            className="absolute hidden lg:block w-[200px] h-[200px] rounded-full object-cover right-[-135px] bottom-[-40px] pointer-events-none select-none shadow-lg z-30 animate-float-v2"
          />

        </div>

      </div>
    </section>
  );
};

// ================= INTERNAL COMPONENT: NATIVE FLAT FOOTER =================
const Footer = () => {
  return (
    <footer className="w-full max-w-[1920px] mx-auto bg-[#E2F0E7] relative mt-20 lg:mt-32 overflow-hidden">
      
      {/* NATIVE DESIGNED SLICE BLOCK ELEMENT */}
      <img 
        src={purpleShapeFooter} 
        alt="" 
        className="absolute right-10 top-35 w-[244px] h-[244px] pointer-events-none select-none z-0 hidden md:block hover:rotate-6 transition-transform duration-700"
      />

      <div className="w-full max-w-[1332px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* ================= SECTION 1: NEWSLETTER AREA ================= */}
        <div className="w-full flex flex-col items-center text-center py-20 border-b border-[#C5D9CC]">
          
          <div className="relative inline-block group">
            
            {/* Left Hand-Drawn Red Arrow Vector */}
            <img 
              src={redArrowLeft} 
              alt="" 
              className="absolute top-[-110px] left-[15%] w-[163px] h-[121px] pointer-events-none select-none hidden sm:block z-20 transition-transform duration-500 group-hover:-translate-y-2 group-hover:-translate-x-1"
            />
            
            {/* Right Hand-Drawn Red Arrow Vector */}
            <img 
              src={redArrowRight} 
              alt="" 
              className="absolute top-[-110px] left-[35%] w-[163px] h-[121px] pointer-events-none select-none hidden sm:block z-20 transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-1"
            />

            {/* Main Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-[64px] lg:leading-[76px] font-bold text-black tracking-tight m-0 max-w-[700px] relative z-10">
              Subscribe to<br />our newsletter
            </h2>
          </div>

          {/* Subtext Paragraph */}
          <p className="text-gray-600 text-sm sm:text-base font-normal mt-4 mb-8 max-w-[480px]">
            To make your stay special and even more memorable
          </p>

          {/* Subscribe Button */}
          <button className="bg-black hover:bg-gray-900 text-white font-medium text-sm sm:text-base px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-sm">
            Subscribe Now
          </button>
        </div>

        {/* ================= SECTION 2: FOOTER LINKS NAVIGATION GRID ================= */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 py-16 text-left">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-gray-900 font-bold text-base tracking-wide m-0">Company</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              <li><a href="#home" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Home</a></li>
              <li><a href="#studio" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Studio</a></li>
              <li><a href="#service" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Service</a></li>
              <li><a href="#blog" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Blog</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-gray-900 font-bold text-base tracking-wide m-0">Terms & Policies</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              <li><a href="#privacy" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Privacy Policy</a></li>
              <li><a href="#terms" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Terms & Conditions</a></li>
              <li><a href="#explore" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Explore</a></li>
              <li><a href="#accessibility" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Accessibility</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-gray-900 font-bold text-base tracking-wide m-0">Follow Us</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              <li><a href="#instagram" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Instagram</a></li>
              <li><a href="#linkedin" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">LinkedIn</a></li>
              <li><a href="#youtube" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Youtube</a></li>
              <li><a href="#twitter" className="text-gray-600 hover:text-black transition-colors text-sm sm:text-base no-underline">Twitter</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
            <h4 className="text-gray-900 font-bold text-base tracking-wide m-0">Terms & Policies</h4>
            <div className="flex flex-col gap-2.5 text-gray-600 text-sm sm:text-base font-normal leading-relaxed">
              <p className="m-0">1498W Fulton st, STE<br />2D Chiego, IL 63867</p>
              <p className="m-0">(123) 456789000</p>
              <p className="m-0"><a href="mailto:info@elementum.com" className="text-gray-600 hover:text-black no-underline transition-colors">info@elementum.com</a></p>
            </div>
          </div>

        </div>

        {/* ================= SECTION 3: COPYRIGHT BOTTOM LINE ================= */}
        <div className="w-full py-6 border-t border-[#C5D9CC] text-center">
          <p className="text-gray-500 text-xs sm:text-sm font-normal m-0 select-none">
            ©2023 Elementum. All rights reserved
          </p>
        </div>

      </div>
    </footer>
  );
};

// ================= 🚀 MASTER CONTAINER EXPORT =================
const Navbar = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setIsMounted(true);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const newParticle = { id: Date.now() + Math.random(), x: clientX, y: clientY };
      setParticles((prev) => [...prev, newParticle].slice(-12)); // Max trail trail footprint limit
    };

    const clearTrail = () => setParticles([]);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', clearTrail);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', clearTrail);
    };
  }, []);

  return (
    <>
      {/* 🔮 RUNTIME CSS STYLE BLOCK FOR COMPATIBLE HIGH-PERFORMANCE ANIMATIONS */}
      <style>{`
        @keyframes floatY1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes floatY2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes floatY3 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes floatY4 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.95; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.01); }
        }
        @keyframes spinSlow {
          from { transform: translateY(-45%) rotate(0deg); }
          to { transform: translateY(-45%) rotate(360deg); }
        }
        .animate-float-v1 { animation: floatY1 3.8s ease-in-out infinite; }
        .animate-float-v2 { animation: floatY2 3s ease-in-out infinite; }
        .animate-float-v3 { animation: floatY3 4.5s ease-in-out infinite; }
        .animate-float-v4 { animation: floatY4 3.2s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulseSlow 4s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 15s linear infinite; }
        .origin-left { transform-origin: left center; }
        .magic-particle-tail {
          position: fixed;
          width: 6px;
          height: 6px;
          background: rgba(235, 25, 25, 0.35);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%) scale(1);
          animation: magicParticleTail 0.8s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
          box-shadow: 0 0 8px rgba(245, 10, 10, 0.5);
        }
        @keyframes magicParticleTail {
          to { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        }
      `}</style>

      {/* MAGICAL MOUSE PARTICLE EFFECTS LAYER */}
      {particles.map((p) => (
        <div 
          key={p.id} 
          className="magic-particle-tail" 
          style={{ left: p.x, top: p.y }} 
        />
      ))}

      <Nav />
      <Hero isMounted={isMounted} />
      <Features />
      <Offerings />
      <Testimonials />
      <Footer />
    </>
  );
};

export default Navbar;