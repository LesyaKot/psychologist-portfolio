import css from "./CallToAction.module.css";

export default function CallToAction() {
  return (
    <section className={css.section}>
      <div className={css.container}>
        <blockquote className={css.quote}>
          «Вам не потрібно ставати іншою людиною. Іноді потрібно лише нарешті
          дозволити собі бути собою».
        </blockquote>

        <div className={css.btnWrapper}>
          <a
            href="https://t.me/TetianaK_psychologist"
            className={css.btn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Записатися на сесію
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
