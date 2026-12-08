import Image from "next/image";
import css from "./WorkWith.module.css";

export default function WorkWith() {
  return (
    <section className={css.section}>
      <div className={css.content}>
        <p className={css.subtitle}>Запити</p>

        <h2 className={css.title} id="work-with">
          З чим я працюю
        </h2>

        <div className={css.details}>
          <div className={css.imageWrapper}>
            <Image
              src="/book.jpg"
              alt="Затишний простір із книжками та природним освітленням"
              fill
              sizes="(max-width: 680px) 340px, (max-width: 900px) 40vw, 420px"
              className={css.image}
            />
          </div>

          <p className={css.description}>
            Емоційне виснаження, втома та професійне вигорання. Тривога,
            внутрішнє напруження та складність розслабитися. Самооцінка,
            невпевненість у собі та внутрішній критик. Особисті межі, почуття
            провини та труднощі з відмовою. Стосунки, близькість, повторювані
            сценарії у взаємодії з іншими. Життєві кризи, зміни та пошук нових
            орієнтирів. Відчуття втрати себе, власних бажань і потреб.
          </p>
        </div>
      </div>
    </section>
  );
}
