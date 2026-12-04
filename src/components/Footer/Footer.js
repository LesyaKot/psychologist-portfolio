import Link from "next/link";
import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footerOuter}>
      <div className={css.container}>
        <div className={css.rightSide}>
          <div className={css.bottomBar}>
            <p>© 2026 ТЕТЯНА КОЛЕСНІКОВА. ПСИХОТЕРАПІЯ.</p>

            <a
              className={css.telegramLink}
              href="https://t.me/TetianaK_psychologist"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написати Тетяні Колесніковій у Telegram"
              title="Telegram"
            >
              <svg
                className={css.telegramIcon}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M21.9 2.6a1.5 1.5 0 0 0-1.6-.2L2.2 9.7a1.4 1.4 0 0 0 .2 2.7l4.6 1.4 1.8 5.6a1.4 1.4 0 0 0 2.5.4l2.6-3.2 4.5 3.3a1.5 1.5 0 0 0 2.3-.9l2.7-14.9a1.5 1.5 0 0 0-.5-1.5ZM9.3 13.2l9-6.5-7.4 7.8-.3 3.1-1.3-4.4Zm8.9 5.1-5-3.7 5.8-8.1-8.9 6.5-4.7-1.5 14.3-5.9-1.5 12.7Z" />
              </svg>
            </a>

            <Link href="/#faq">Поширені запитання</Link>

            <Link href="/cooperation">Умови співпраці</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
