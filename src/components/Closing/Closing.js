import Link from "next/link";
import css from "./Closing.module.css";

export default function Closing() {
  return (
    <section
      className={css.closing}
      id="contacts"
      aria-labelledby="contacts-title"
    >
      <div className={css.content}>
        <p className={css.subtitle}>На завершення</p>

        <p className={css.description}>
          Я вірю, що психологічна робота починається з можливості бути почутим і
          прийнятим. Тут не потрібно бути правильними, сильними, зручними чи
          мати готові відповіді на всі запитання. Можна приходити з
          розгубленістю, втомою, сумнівами, тривогою або просто з відчуттям, що
          щось у житті хочеться змінити. Ми будемо досліджувати це разом — у
          вашому темпі, з повагою до вашого досвіду та особистих меж.
        </p>

        <a
          href="https://t.me/TetianaK_psychologist"
          className={css.btn}
          target="_blank"
          rel="noopener noreferrer"
        >
          Написати в телеграм
        </a>

        <p className={css.signature}>Дякую за довіру.</p>

        {/* <div className={css.contactLinks}>
          <a
            className={css.button}
            href="https://t.me/TetianaK_psychologist"
            target="_blank"
            rel="noopener noreferrer"
          >
            Написати в Telegram
          </a>
        </div> */}
      </div>
    </section>
  );
}
