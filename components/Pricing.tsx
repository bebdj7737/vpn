"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Star } from "lucide-react";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  data: string;
  features: string[];
  popular?: boolean;
}

const plans: Plan[] = [
  {
    id: "daily",
    name: "Дневной",
    price: "149",
    period: "1 день",
    data: "1 ГБ",
    features: [
      "1 ГБ трафика",
      "Высокая скорость",
      "Все сервисы и платформы",
      "Поддержка 24/7",
    ],
  },
  {
    id: "standard",
    name: "Стандарт",
    price: "990",
    period: "30 дней",
    data: "20 ГБ",
    features: [
      "20 ГБ трафика",
      "Высокая скорость",
      "Все сервисы и платформы",
      "Поддержка 24/7",
    ],
  },
  {
    id: "unlimited",
    name: "Безлимит",
    price: "1 490",
    period: "30 дней",
    data: "∞ безлимит",
    popular: true,
    features: [
      "Безлимитный трафик",
      "Высокая скорость",
      "Все сервисы и платформы",
      "Приоритетная поддержка",
    ],
  },
  {
    id: "premium",
    name: "Премиум",
    price: "2 490",
    period: "30 дней",
    data: "∞ безлимит",
    features: [
      "Безлимитный трафик",
      "Максимальная скорость",
      "Все сервисы и платформы",
      "Приоритетная поддержка",
      "Персональный менеджер",
    ],
  },
];

interface PricingProps {
  onOpenModal: (plan: Plan) => void;
}

export default function Pricing({ onOpenModal }: PricingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-500 mb-4">
            Тарифы
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white">
            Выберите свой план
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Прозрачные цены без скрытых платежей. Платите только за то, что нужно.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className={`relative rounded-2xl p-7 flex flex-col transition-all duration-300 ${
                plan.popular
                  ? "bg-black dark:bg-white text-white dark:text-black shadow-2xl shadow-black/30 dark:shadow-white/20 scale-[1.02]"
                  : "bg-white dark:bg-white/[0.03] border border-black/5 dark:border-white/5 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-white/5 hover:-translate-y-1"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 text-white text-xs font-semibold shadow-lg">
                    <Star size={12} className="fill-current" />
                    <span>Популярный</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-lg font-bold mb-1 ${
                    plan.popular ? "text-white dark:text-black" : "text-black dark:text-white"
                  }`}
                >
                  {plan.name}
                </h3>
                <div
                  className={`text-4xl font-black mb-1 ${
                    plan.popular ? "text-white dark:text-black" : "text-black dark:text-white"
                  }`}
                >
                  {plan.price}
                  <span className="text-lg font-medium">₽</span>
                </div>
                <div
                  className={`text-sm ${
                    plan.popular
                      ? "text-white/70 dark:text-black/60"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {plan.period} · {plan.data}
                </div>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <Check
                      size={15}
                      className={`flex-shrink-0 ${
                        plan.popular
                          ? "text-white dark:text-black"
                          : "text-green-500"
                      }`}
                    />
                    <span
                      className={
                        plan.popular
                          ? "text-white/90 dark:text-black/80"
                          : "text-gray-600 dark:text-gray-300"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onOpenModal(plan)}
                className={`w-full py-3 rounded-full font-semibold text-sm transition-all duration-200 ${
                  plan.popular
                    ? "bg-white dark:bg-black text-black dark:text-white hover:opacity-90"
                    : "bg-black dark:bg-white text-white dark:text-black hover:opacity-80"
                }`}
              >
                Подключить
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
