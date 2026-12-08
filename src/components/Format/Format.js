import Image from "next/image";
import css from "./Format.module.css";

export default function Format() {
  return (
    <section className={css.section}>
      <div className={css.content}>
        <p className={css.subtitle}>Формат роботи</p>

        <h2 className={css.title} id="format">
          Індивідуальна психотерапія
        </h2>

        <div className={css.details}>
          <p className={css.description}>
            Працюю індивідуально з дорослими, онлайн. Не працюю із залежностями
            від психоактивних речовин і не проводжу сімейну чи парну терапію.
            Сесія триває 55 хвилин.
          </p>

          <div className={css.imageWrapper}>
            <Image
              src="/two.jpeg"
              alt="Світла затишна кімната з двома кріслами"
              fill
              sizes="(max-width: 680px) 340px, (max-width: 900px) 40vw, 420px"
              className={css.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
