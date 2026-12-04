"use client";

import { useState } from "react";
import css from "./Faq.module.css";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "У яких напрямах чи методах ви працюєте?",
      answer:
        "У своїй практиці я використовую методи з доведеною ефективністю, адаптуючи їх під ваші індивідуальні потреби.",
    },
    {
      question: "Скільки зазвичай триває сесія?",
      answer:
        "Індивідуальні сесії тривають 50 хвилин. Для нашої першої ознайомчої зустрічі ми можемо запланувати 75 хвилин, щоб у нас було достатньо часу для обговорення вашої історії та цілей.",
    },
    {
      question: "Як часто потрібно приходити на сесії?",
      answer:
        "Для досягнення стійкого результату стандартний формат — це зустрічі один раз на тиждень у фіксований час. У періоди гострої кризи ми можемо узгодити зустрічі двічі на тиждень.",
    },
    {
      question: "Які ваші правила скасування візиту?",
      answer:
        "Я прошу попереджати про скасування візиту щонайменше за 24 години. У разі пропуску зустрічі або її скасування менш ніж за 24 години, стягується повна вартість сесії.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className={css.section} aria-labelledby="faq-title" id="faq">
      <div className={css.container}>
        <p className={css.subtitle}>Питання та відповіді</p>
        <h2 className={css.title} id="faq-title">
          Поширені запитання
        </h2>

        <div className={css.faqList}>
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div className={css.faqItem} key={faq.question}>
                <button
                  className={css.question}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>
                  <span className={css.arrow} aria-hidden="true" />
                </button>

                <div
                  className={`${css.answerWrapper} ${
                    isOpen ? css.answerOpen : ""
                  }`}
                  id={answerId}
                  aria-hidden={!isOpen}
                >
                  <div className={css.answerInner}>
                    <p className={css.answer}>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
