import Image from "next/image";
import { ArrowRight } from "../icons";

export function Bonus({
  tone = "lime",
  leadHref = "/for-business/#lead",
  audience = "business",
}: {
  tone?: "lime" | "lilac";
  leadHref?: string;
  /** гостю нечего «получать за 0 рублей» — это предложение заведению */
  audience?: "guest" | "business";
}) {
  const guest = audience === "guest";
  const href = guest ? "#profile" : leadHref;
  return (
    <section
      className="relative w-full py-12 lg:py-20"
      style={{ backgroundColor: tone === "lilac" ? "#e4aeff" : "#c7ff00" }}
    >
      <div className="container-shell flex flex-col gap-8 lg:gap-10">
        <h2 className="text-center text-[32px] font-medium leading-[1.1] text-[#19191a] sm:text-[40px] lg:text-[46px]">
          {guest ? "Как начать пользоваться" : "Приветственный бонус"}
        </h2>

        <div className="mx-auto flex w-full max-w-[1008px] flex-col overflow-hidden rounded-[24px] bg-white md:flex-row">
          <div className="flex flex-1 flex-col gap-4 p-8 lg:p-10">
            <span className="text-[13px] leading-4 text-[#626c79]">
              {guest
                ? "Для гостей ресторанов, кофеен и сервисов доставки"
                : "Для ресторанов и сетей общественного питания"}
            </span>
            <p className="text-[32px] font-medium leading-[1.05] text-[#19191a] lg:text-[40px]">
              {guest ? "Ничего настраивать не нужно" : "Пилот за 0 рублей"}
            </p>
            <p className="text-[16px] leading-[1.3] text-[#626c79]">
              {guest
                ? "Откройте меню в приложении заведения — подборка соберётся сама"
                : "Подключим движок и измерим эффект A/B-тестом на вашей аудитории"}
            </p>
            <div className="mt-auto flex items-center justify-between pt-6">
              <span className="font-display text-[20px] font-medium text-[#19191a]">
                food
                <span className="text-[0.645em] font-bold">2</span>mood
              </span>
              <a href={href} className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#dde3ea] bg-white px-5 text-[15px] font-medium text-[#19191a] transition-colors hover:bg-[#f1f2f4]">
                {guest ? "Как это работает" : "Получить"}
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-indigo text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </div>

          <div className="relative min-h-[220px] flex-1 md:min-h-0">
            <Image
              src="/assets/hero/hero-bg.webp"
              alt="Гости в ресторане"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover object-[50%_42%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
