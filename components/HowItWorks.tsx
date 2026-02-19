"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingCart, QrCode, Wifi } from "lucide-react";

const steps = [
  {
    icon: ShoppingCart,
    number: "01",
    title: "Выберите тариф",
    description:
      "Выберите подходящий план — от дневного до безлимитного. Всё максимально просто и прозрачно.",
  },
  {
    icon: QrCode,
    number: "02",
    title: "Оплатите и получите QR-код",
    description:
      "После оплаты на вашу почту придёт QR-код для активации eSIM. Всего за несколько секунд.",
  },
  {
    icon: Wifi,
    number: "03",
    title: "Сканируйте — интернет работает",
    description:
      "Отсканируйте QR-код камерой телефона, активируйте eSIM и наслаждайтесь стабильным интернетом.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-500 mb-4">
            Просто и быстро
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white">
            Как это работает
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Три шага — и вы уже в сети. Никаких сложностей, никаких ожиданий.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              className="relative group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(100%-0px)] w-full h-px bg-gradient-to-r from-blue-500/30 to-transparent z-0" />
              )}

              <div className="relative z-10 p-8 rounded-2xl border border-black/5 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] hover:bg-gray-100/50 dark:hover:bg-white/[0.04] transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-5xl font-black text-black/5 dark:text-white/5 leading-none select-none">
                    {step.number}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mb-5 shadow-lg shadow-blue-500/25">
                  <step.icon size={22} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
