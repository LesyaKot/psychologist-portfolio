import Image from "next/image";
import css from "./Psychology.module.css";

export default function Psychology() {
  return (
    <section className={css.section}>
      <div className={css.container}>
        <p className={css.subtitle}>Про психотерапію</p>

        <div className={css.content}>
          <blockquote className={css.quote}>
            Психотерапія — це простір, у якому можна уважніше прислухатися до
            себе, краще зрозуміти свої почуття, потреби та переживання,
            дослідити власний досвід і те, як він впливає на ваше життя та
            стосунки з іншими. Це можливість говорити про складне, помічати
            звичні способи реагування, розуміти причини внутрішніх переживань і
            поступово відкривати для себе нові способи взаємодії із собою та
            світом. Психотерапія не змінює життя за одну зустріч. Але крок за
            кроком допомагає краще розуміти себе, знаходити внутрішню опору,
            робити усвідомлений вибір і змінювати те, що раніше здавалося
            незмінним. Це шлях до глибшого розуміння себе та можливості жити
            інакше — у власному темпі, з увагою до вашої історії та досвіду.
          </blockquote>

          <div className={css.imageWrapper}>
            <Image
              src="/session.jpeg"
              alt="Психолог і клієнт під час спокійної розмови"
              fill
              sizes="(max-width: 680px) 300px, 340px"
              className={css.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
