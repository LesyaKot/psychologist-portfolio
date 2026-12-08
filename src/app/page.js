import Image from "next/image";
import css from "./page.module.css";
import ScrollToTop from "@/components/ScrollToTop.js/ScrollToTop";
import Closing from "@/components/Closing/Closing";
import HowWork from "@/components/HowWork/HowWork";
import WorkWith from "@/components/WorkWith/WorkWith";
import CallToAction from "@/components/CallToAction/CallToAction";
import Faq from "@/components/Faq/Faq";
import Format from "@/components/Format/Format";
import Psychology from "@/components/Psychology/Psychology";
import Reviews from "@/components/Reviews/Reviews";

export default function Home() {
  return (
    <main>
      <section className={css.container}>
        <div className={css.contentGrid}>
          <div className={css.textContent}>
            <h2 className={css.subtitle}>Практикуючий психолог</h2>

            <h2 className={css.subtitle}>
              Членкиня Національної психологічної асоціації України
            </h2>

            <div className={css.textBlock}>
              <h1 className={css.description}>
                Індивідуальні психологічні консультації онлайн.
              </h1>

              <p className={css.text}>
                «Можна не знати, як змінити своє життя. Але можна почати з
                бажання зрозуміти себе».
              </p>
            </div>
          </div>

          <div className={css.imageWrapper}>
            <Image
              src="/photoTanya2.jpg"
              alt="Психолог Тетяна Колеснікова"
              width={600}
              height={700}
              priority
              className={css.photo}
            />
          </div>
        </div>
      </section>
      <Psychology />
      <HowWork />
      <WorkWith />
      <CallToAction />
      <Format />
      <Faq />
      <Reviews />
      <Closing />
      <ScrollToTop />
    </main>
  );
}
