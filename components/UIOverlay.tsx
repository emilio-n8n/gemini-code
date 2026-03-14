"use client";
import { motion } from "framer-motion";
import { chapters } from "@/config/chapters";

export default function UIOverlay() {
  return (
    <div className="w-full z-10 relative scroll-container">
      {chapters.map((chap, i) => (
        <div key={i} className="h-screen w-full flex items-center p-8 lg:p-24 relative pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.5 }}
            className={`glass-panel p-8 max-w-md pointer-events-auto
              ${i === 0 ? "ml-[5vw] mb-[10vh]" : ""} 
              ${i === 1 ? "mr-auto ml-[5vw]" : ""} 
              ${i === 2 ? "ml-auto mr-[5vw] mt-[10vh]" : ""} 
              ${i === 3 ? "ml-auto mr-[5vw] mb-[20vh]" : ""} 
              ${i === 4 ? "mr-auto ml-[5vw] mt-[10vh]" : ""} 
              ${i === 5 ? "mx-auto text-center" : ""}
            `}
          >
            <h2 className="text-sm uppercase tracking-[0.3em] font-semibold text-gray-400 mb-2">{chap.title}</h2>
            <h3 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4 text-gradient">{chap.subtitle}</h3>
            <p className="text-gray-300 font-light leading-relaxed">{chap.desc}</p>
            {chap.cta && (
              <button className="mt-8 bg-white text-black px-8 py-3 rounded-full font-medium tracking-wide hover:scale-105 transition-transform">
                Access Portal
              </button>
            )}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
