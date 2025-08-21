"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { FileText, Search, Type, ClipboardList } from "lucide-react";
import CurvedLoop from "./CurvedLoop";
import ScrollStack from "./ScrollStack";
import type { Variants } from "framer-motion";

const ParticleBackground = () => {
  const COLORS = ["#5D5FEF", "#EFA6BE", "#F96A6A"];

  const particles = useMemo(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 10 + 8,
        duration: Math.random() * 8 + 8,
        delay: Math.random() * 6,
        opacity: Math.random() * 0.4 + 0.4,
        color: COLORS[i % COLORS.length],
      })),
    []
  );

  const particleVariants: Variants & { [key: string]: any } = {
    animate: (i: number) => ({
      x: [
        particles[i].x,
        particles[i].x + (Math.random() * 80 - 40),
        particles[i].x,
      ],
      y: [
        particles[i].y,
        particles[i].y + (Math.random() * 80 - 40),
        particles[i].y,
      ],
      opacity: [0, particles[i].opacity, 0],
      scale: [0, 1.4, 0],
      rotate: [0, 360, 720],
      transition: {
        duration: particles[i].duration,
        delay: particles[i].delay,
        repeat: Infinity,
        ease: "easeInOut",
        times: [0, 0.5, 1],
      },
    }),
  };

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full blur-sm"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.color,
          }}
          variants={particleVariants}
          animate="animate"
          custom={p.id}
        />
      ))}
    </div>
  );
};

interface CardProps {
  title: string;
  description: string;
  index: number;
  icon: React.ReactNode;
}

const Card = ({ title, description, index, icon }: CardProps) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: index * 0.2,
        ease: "easeOut",
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.05 }}
      className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-400">
          {icon}
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#5D5FEF] to-[#EFA6BE]">
          {title}
        </h2>
      </div>
      <p className="text-gray-300 text-base sm:text-lg leading-relaxed pl-1">
        {description}
      </p>
    </motion.div>
  );
};

const About = () => {
  const scrollStackRef = useRef(null);

  const cards = [
    {
      title: "Data Entry",
      description:
        "Fast and accurate data input into Excel, Google Sheets, or company databases.",
      icon: <Type className="w-6 h-6 text-white" />,
    },
    {
      title: "PDF / Image to Excel or Word",
      description:
        "Convert PDF, scanned files, or images into editable and well-formatted documents.",
      icon: <FileText className="w-6 h-6 text-white" />,
    },
    {
      title: "Web Research",
      description:
        "Collect and organize information from the web with accuracy and reliability.",
      icon: <Search className="w-6 h-6 text-white" />,
    },
    {
      title: "Copy Paste & Typing Jobs",
      description:
        "Manual copy-paste tasks, typing handwritten notes, and formatting documents.",
      icon: <ClipboardList className="w-6 h-6 text-white" />,
    },
  ];

  return (
    <section
      className="relative bg-black min-h-screen text-white overflow-hidden px-4 sm:px-6 lg:px-12 xl:px-24 py-16"
      id="Expertise"
    >
      <ParticleBackground />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center gap-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* الشريط المتحرك */}
        <CurvedLoop
          marqueeText="Fast Typing ✦ Accurate Data Entry ✦ File Conversion ✦ Web Research ✦ Excel Management ✦ Reliable Support"
          speed={1.8}
          curveAmount={300}
          direction="left"
          interactive
          className="py-16"
        />

        {/* الكروت */}
        <ScrollStack
          ref={scrollStackRef}
          className="custom-scrollbar max-h-[600px] w-full overflow-y-auto"
        >
          {cards.map((card, index) => (
            <Card
              key={card.title}
              title={card.title}
              description={card.description}
              icon={card.icon}
              index={index}
            />
          ))}
        </ScrollStack>
      </motion.div>
    </section>
  );
};

export default About;
