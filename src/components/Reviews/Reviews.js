import css from "./Reviews.module.css";

const reviewsData = [
  {
    text: "«Терапія з Тетяною допомогла мені знайти внутрішню опору в період життєвої кризи. Я нарешті змогла скинути тягар і розібратися зі своїми емоціями.»",
    author: "Олександр, 27 років",
  },
  {
    text: "«Дякую за дбайливий супровід крізь мою тривожність. Практичні інструменти, які ми розробили на сесіях, дійсно допомагають справлятися з повсякденними викликами на роботі й не тільки.»",
    author: "Марія, 24 роки",
  },
  {
    text: "«Завдяки Тетяні повністю змінився мій підхід до внутрішньої стійкості. Я змогла переосмислити сценарії, які роками керували моїм життям. Це був найкращий внесок у власне ментальне здоров’я.»",
    author: "Олена, 41 рік",
  },
];

export default function Reviews() {
  return (
    <section className={css.section} aria-labelledby="reviews-title">
      <div className={css.container}>
        <div className={css.headerBlock}>
          <h2 className={css.mainTitle} id="reviews-title">
            Відгуки
          </h2>
        </div>

        <div className={css.grid}>
          {reviewsData.map((review) => (
            <article className={css.reviewCard} key={review.author}>
              <p className={css.text}>{review.text}</p>
              <p className={css.author}>{review.author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
