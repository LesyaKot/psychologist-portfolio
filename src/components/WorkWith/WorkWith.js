import css from "./WorkWith.module.css";

export default function WorkWith() {
  return (
    <section className={css.section}>
      <div className={css.content}>
        <p className={css.subtitle}>Запити</p>
        <h2 className={css.title} id="work-with">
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
      </div>
    </section>
  );
}
