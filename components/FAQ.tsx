"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Что такое eSIM?",
    a: "eSIM — это встроенная цифровая SIM-карта в вашем смартфоне. Вместо физической карты вы просто сканируете QR-код, и интернет начинает работать. Никаких визитов в магазин, никакого ожидания.",
  },
  {
    q: "Как быстро я получу доступ к интернету?",
    a: "После оплаты QR-код для активации приходит на почту в течение нескольких минут. Весь процесс установки занимает не более 5 минут.",
  },
  {
    q: "Мой телефон поддерживает eSIM?",
    a: "Большинство современных смартфонов поддерживают eSIM: iPhone XS и новее, Samsung Galaxy S21+, Google Pixel 3 и новее, а также многие другие модели. Уточнить совместимость можно в настройках устройства или у нашей поддержки.",
  },
  {
    q: "Что значит «безлимитный трафик»?",
    a: "Это означает отсутствие ограничений по объёму данных — вы можете смотреть видео, слушать музыку и работать онлайн без беспокойства о том, что трафик закончится.",
  },
  {
    q: "Работает ли интернет за рубежом?",
    a: "Да, наши тарифы обеспечивают стабильный интернет во множестве стран. Конкретный список покрытия уточняйте у службы поддержки.",
  },
  {
    q: "Нужно ли что-то дополнительно устанавливать?",
    a: "Нет. Никаких дополнительных приложений устанавливать не нужно. Достаточно просто сканировать QR-код и активировать eSIM в стандартных настройках телефона.",
  },
  {
    q: "Можно ли использовать несколько eSIM на одном устройстве?",
    a: "Большинство современных смартфонов поддерживают несколько eSIM одновременно. Вы можете хранить несколько профилей и переключаться между ними прямо в настройках.",
  },
  {
    q: "Как продлить тариф?",
    a: "За несколько дней до окончания срока действия мы отправим напоминание на вашу почту. Продлить тариф можно через нашу службу поддержки или приобрести новый план.",
  },
  {
    q: "Как связаться с поддержкой?",
    a: "Напишите нам на support@zaitsevgroup.ru. Мы на связи и готовы помочь с любыми вопросами по подключению и использованию сервиса.",
  },
  {
    q: "Есть ли пробный период?",
    a: "Да, вы можете начать с дневного тарифа за 149₽ — это отличная возможность убедиться в качестве сервиса перед выбором долгосрочного плана.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="border-b border-black/5 dark:border-white/5 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="text-base font-medium text-black dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
          {q}
        </span>
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center">
          {open ? (
            <Minus size={14} className="text-gray-500" />
          ) : (
            <Plus size={14} className="text-gray-500" />
          )}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-4 bg-gray-50/50 dark:bg-white/[0.01]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-purple-500 mb-4">
            FAQ
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white">
            Частые вопросы
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Всё, что нужно знать перед подключением
          </p>
        </div>

        <div className="bg-white dark:bg-white/[0.02] rounded-2xl border border-black/5 dark:border-white/5 px-6 sm:px-8">
          {faqs.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
