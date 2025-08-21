"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ContainerScroll } from "@/components/Services/container-scroll-animation";
import GlitchText from "./GlitchText";
import { buttonVariants } from "@/components/ui/button";
import clsx from "clsx";

// Particle Background Component
const ParticleBackground = () => {
  const COLORS = ["#5D5FEF", "#EFA6BE", "#F96A6A", "#7EE7D2", "#FFD700"];

  const particles = useMemo(
    () =>
      Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 10 + 5,
        duration: Math.random() * 12 + 6,
        delay: Math.random() * 3,
        opacity: Math.random() * 0.6 + 0.4,
        color: COLORS[i % COLORS.length],
      })),
    []
  );

  const particleVariants = {
    animate: (i: number) => ({
      x: [particles[i].x, particles[i].x + (Math.sin(i) * 120), particles[i].x],
      y: [particles[i].y, particles[i].y + (Math.cos(i) * 120), particles[i].y],
      opacity: [0.2, particles[i].opacity, 0.2],
      scale: [0.5, 1.8, 0.5],
      rotate: [0, 360, 0],
      transition: {
        duration: particles[i].duration,
        delay: particles[i].delay,
        repeat: Infinity,
        ease: "easeInOut",
      },
    }),
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.color,
            filter: "blur(2px)",
          }}
          variants={particleVariants}
          animate="animate"
          custom={p.id}
        />
      ))}
    </div>
  );
};

const Services = () => {
  const [showSkills, setShowSkills] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleToggleSkills = () => {
    setShowSkills((prev) => !prev);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 70 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
        type: "spring",
        stiffness: 90,
        staggerChildren: 0.3,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="services"
      className="relative min-h-screen bg-black py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <ParticleBackground />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Title */}
        <ContainerScroll
          titleComponent={
            <motion.div variants={childVariants}>
              <GlitchText
                speed={0.6}
                enableShadows
                className="text-center text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-xl"
              >
                My Data Entry Services
              </GlitchText>
            </motion.div>
          }
        >
          <motion.img
            src="/images/data-entry.png"
            alt="Data Entry Illustration"
            variants={childVariants}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{
              scale: 1.04,
              boxShadow: "0 0 40px rgba(255,255,255,0.25)",
            }}
            transition={{ duration: 1.3, ease: "easeOut" }}
            className="w-full max-w-5xl mx-auto mt-20 object-contain rounded-3xl shadow-2xl border border-white/15"
            draggable={false}
          />
        </ContainerScroll>

        {/* Button */}
        {/* <motion.div className="flex justify-center mt-20" variants={childVariants}>
          <button
            onClick={handleToggleSkills}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={clsx(
              buttonVariants({ variant: "default", size: "lg" }),
              "px-12 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-semibold rounded-2xl shadow-2xl transform transition-all duration-300",
              hovered && "scale-105 shadow-[0_0_30px_rgba(94,95,239,0.5)]"
            )}
          >
            {showSkills ? "Hide My Skills" : "Show My Skills"}
            <motion.span
              className="inline-block ml-3"
              animate={{ x: hovered ? 6 : 0, rotate: hovered ? 360 : 0 }}
              transition={{ duration: 0.4 }}
            >
              →
            </motion.span>
          </button>
        </motion.div> */}

        {/* Skills List */}
        <AnimatePresence>
          {showSkills && (
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 70 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="mt-20 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 text-white"
            >
              {[
                "Data Entry & Data Processing",
                "Excel & Google Sheets Management",
                "PDF / Image to Word or Excel Conversion",
                "Web Research & Data Collection",
                "Copy-Paste & Typing Jobs",
                "Data Cleaning & Formatting",
              ].map((skill, index) => (
                <motion.div
                  key={index}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 shadow-xl hover:bg-white/10 transition-all"
                  variants={childVariants}
                >
                  <h3 className="text-lg font-semibold">{skill}</h3>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Services;
