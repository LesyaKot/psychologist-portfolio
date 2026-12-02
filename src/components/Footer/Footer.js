import Link from "next/link";
import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footerOuter}>
      <div className={css.container}>
        <div className={css.leftSide}>
          <h2 className={css.title}>
            Почніть свій <span className={css.italicRow}>шлях.</span>
          </h2>

          <a
            className={css.button}
            href="https://t.me/TetianaK_psychologist"
            target="_blank"
            rel="noopener noreferrer"
          >
            Написати в Telegram
          </a>
        </div>

        <div className={css.rightSide}>
          <div className={css.bottomBar}>
            <p>© 2026 ТЕТЯНА КОЛЕСНІКОВА. ПСИХОТЕРАПІЯ.</p>

            <Link href="/faq">Поширені запитання</Link>

            <Link href="/terms">Умови співпраці</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
