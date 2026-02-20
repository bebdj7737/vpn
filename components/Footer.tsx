"use client";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-black/5 dark:border-white/5 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Logo & tagline */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">Z</span>
              </div>
              <span className="font-bold text-sm tracking-widest uppercase text-black dark:text-white">
                ZAITSEV GROUP
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
              Мобильный интернет нового поколения. Без ограничений, без сложностей.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {[
              { label: "Тарифы", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
              { label: "Контакты", href: "mailto:support@zaitsevgroup.ru" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <a
              href="mailto:support@zaitsevgroup.ru"
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              support@zaitsevgroup.ru
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-black/5 dark:border-white/5 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            © {currentYear} ZAITSEV GROUP. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
