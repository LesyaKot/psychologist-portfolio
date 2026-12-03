import css from "./services.module.css";

export default function WorkWith() {
  return (
    <section className={css.section}>
      <div className={css.content}>
        <h2 className={css.title} id="work-title">
          З чим я працюю
        </h2>

        <p className={css.description}>
          Емоційне виснаження, втома та професійне вигорання. Тривога, внутрішнє
          напруження та складність розслабитися. Самооцінка, невпевненість у
          собі та внутрішній критик. Особисті межі, почуття провини та труднощі
          з відмовою. Стосунки, близькість, повторювані сценарії у взаємодії з
          іншими. Життєві кризи, зміни та пошук нових орієнтирів. Відчуття
          втрати себе, власних бажань і потреб.
        </p>

        <a
          href="https://t.me/TetianaK_psychologist"
          className={css.btn}
          target="_blank"
          rel="noopener noreferrer"
        >
          Записатися
        </a>
      </div>
    </section>
  );
}
