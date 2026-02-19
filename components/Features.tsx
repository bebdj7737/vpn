"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, CheckCircle, Infinity, Clock, Globe, Smartphone } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Быстрая установка",
    description: "От покупки до работающего интернета — всего 5 минут. Просто сканируйте QR-код.",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: CheckCircle,
    title: "Работает сразу",
    description: "Никаких дополнительных настроек. Активировали — и интернет уже работает.",
    color: "from-green-400 to-emerald-600",
  },
  {
    icon: Infinity,
    title: "Безлимитный трафик",
    description: "Смотрите видео, слушайте музыку, работайте — без подсчёта гигабайт.",
    color: "from-blue-400 to-cyan-600",
  },
  {
    icon: Clock,
    title: "Стабильное соединение 24/7",
    description: "Надёжная работа в любое время суток, без перебоев и ограничений по скорости.",
    color: "from-violet-400 to-purple-600",
  },
  {
    icon: Globe,
    title: "Доступ ко всем сервисам",
    description: "Работают все приложения, стриминговые платформы и онлайн-сервисы.",
    color: "from-pink-400 to-rose-600",
  },
  {
    icon: Smartphone,
    title: "Поддержка всех устройств",
    description: "iPhone, Samsung, Google Pixel и другие современные смартфоны с поддержкой eSIM.",
    color: "from-indigo-400 to-blue-600",
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 px-4 bg-gray-50/50 dark:bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-violet-500 mb-4">
            Преимущества
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white">
            Всё включено
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Никаких компромиссов. Только полноценный мобильный интернет без ограничений.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              className="group p-7 rounded-2xl border border-black/5 dark:border-white/5 bg-white dark:bg-white/[0.02] hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-white/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg`}
              >
                <feature.icon size={22} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-black dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
