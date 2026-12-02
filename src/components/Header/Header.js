// import Link from "next/link";
// import css from "./Header.module.css";

// export default function Header() {
//   return (
//     <header>
//       <div className={css.container}>
//         <div className={css.logo}>
//           <Link href="/" className={css.name}>
//             Тетяна Колеснікова
//           </Link>
//         </div>

//         <div className={css.navigation}>
//           <nav className={css.navwrap}>
//             <Link href="/" className={css.navlink}>
//               Психотерапія
//             </Link>
//             <Link href="/about" className={css.navlink}>
//               Про мене
//             </Link>
//             <Link href="/services" className={css.navlink}>
//               Послуги
//             </Link>
//           </nav>
//         </div>

//                 <div className={css.btnwrap}>
//           <a
//             href="https://t.me/TetianaK_psychologist"
//             className={css.btn}
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Записатися
//           </a>
//         </div>
//       </div>
//     </header>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import css from "./Header.module.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isThemeReady, setIsThemeReady] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const initialTheme = savedTheme === "dark" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", initialTheme);

    setIsDark(initialTheme === "dark");
    setIsThemeReady(true);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    setIsDark(newTheme === "dark");
  };

  return (
    <header className={css.header}>
      <div className={css.container}>
        <div className={css.headerInner}>
          <Link href="/" className={css.brand} onClick={closeMenu}>
            Тетяна Колеснікова
          </Link>

          <div className={css.headerActions}>
            <button
              className={css.themeToggle}
              type="button"
              onClick={toggleTheme}
              disabled={!isThemeReady}
              aria-label={
                isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему"
              }
              title={isDark ? "Світла тема" : "Темна тема"}
            >
              {isDark ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            <button
              className={css.navToggle}
              type="button"
              aria-expanded={isOpen}
              aria-controls="site-nav"
              aria-label={isOpen ? "Закрити меню" : "Відкрити меню"}
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg
                className={css.iconOpen}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M3 7h18M3 12h18M3 17h18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              <svg
                className={css.iconClose}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6 6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav
            className={`${css.nav} ${isOpen ? css.navOpen : ""}`}
            id="site-nav"
            aria-label="Основна навігація"
          >
            <Link href="/about" onClick={closeMenu}>
              Про мене
            </Link>

            <Link href="/therapy" onClick={closeMenu}>
              Мій підхід
            </Link>

            <Link href="/services" onClick={closeMenu}>
              З чим я працюю
            </Link>

            <Link href="/cooperation" onClick={closeMenu}>
              Умови співпраці
            </Link>

            <Link href="/format" onClick={closeMenu}>
              Формат зустрічей
            </Link>

            <a
              href="https://t.me/TetianaK_psychologist"
              className={css.navCta}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              Записатися
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
