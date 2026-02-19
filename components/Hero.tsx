"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";

interface HeroProps {
  onOpenModal: () => void;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: "easeOut" as const },
});

export default function Hero({ onOpenModal }: HeroProps) {
  const bullets = [
    "Работает с первой секунды",
    "Установка за 5 минут",
    "Никаких дополнительных приложений",
    "Доступ ко всем сервисам и платформам",
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-20 px-4 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          {...fadeUp(0)}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 dark:text-blue-300 text-sm font-medium mb-8"
        >
          <Zap size={14} className="fill-current" />
          <span>eSIM нового поколения</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          {...fadeUp(0.12)}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          Интернет{" "}
          <span className="gradient-text">без границ</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          {...fadeUp(0.24)}
          className="text-lg sm:text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Мобильный интернет нового поколения. Включать что-либо дополнительно
          не нужно — просто работает.
        </motion.p>

        {/* CTA */}
        <motion.div
          {...fadeUp(0.36)}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <button
            onClick={onOpenModal}
            className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black font-semibold text-base hover:opacity-80 transition-all duration-200 shadow-xl shadow-black/20 dark:shadow-white/10"
          >
            Подключить сейчас
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
          <a
            href="#pricing"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-black/10 dark:border-white/10 text-black dark:text-white font-medium text-base hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-200"
          >
            Смотреть тарифы
          </a>
        </motion.div>

        {/* Bullets */}
        <motion.div
          {...fadeUp(0.48)}
          className="flex flex-wrap justify-center gap-4 sm:gap-6"
        >
          {bullets.map((b, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400"
            >
              <CheckCircle2
                size={16}
                className="text-green-500 flex-shrink-0"
              />
              <span>{b}</span>
            </div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.6)}
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "5 мин", label: "до подключения" },
            { value: "24/7", label: "стабильная работа" },
            { value: "100+", label: "стран охвата" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-black dark:text-white">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-black to-transparent pointer-events-none" />
    </section>
  );
}
