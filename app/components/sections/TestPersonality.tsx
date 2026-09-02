export function TestPersonality({ leadHref = "/for-business/#lead" }: { leadHref?: string }) {
  return (
    <section id="profile" className="relative w-full bg-white py-14 lg:py-24">
      <div className="container-shell flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-[900px] text-[32px] font-medium leading-[1.1] text-[#19191a] sm:text-[40px] lg:text-[46px]">
          Цифровой вкусовой профиль гостя
        </h2>
        <p className="max-w-[720px] text-[18px] leading-[1.3] text-[#626c79]">
          Система разбирает историю заказов и текущую корзину, определяет
          любимые вкусы, ингредиенты и кухни — и сопоставляет их с размеченным
          меню заведения.
        </p>

        {/* Планшет с превью теста.
            Оригинальный скриншот экрана из макета в проект не попал, поэтому
            экран занят фирменной заставкой, а не пустой серой плашкой. */}
        <div className="mt-6 w-full max-w-[820px]">
          <div className="relative mx-auto aspect-[16/10] w-full rounded-[38px] bg-[#e4aeff] p-[14px] shadow-[0_30px_70px_-40px_rgba(120,60,170,0.45)]">
            <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-[#f1f1ff]">
              <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
                {/* маскот многоцветный и на светло-сиреневом экране теряется —
                    приводим к монохромному силуэту в тон рамки планшета */}
                <img
                  src="/assets/hero/mascot-ouo.svg"
                  alt=""
                  className="w-[120px]"
                  style={{ filter: "brightness(0) saturate(100%) invert(72%) sepia(28%) saturate(1200%) hue-rotate(245deg) brightness(101%) contrast(101%)" }}
                />
                <p className="m-0 text-[26px] font-medium leading-[1.15] text-[#19191a]">
                  Вкусы, ингредиенты, кухни
                </p>
                <p className="m-0 text-[16px] leading-[1.2] text-[#626c79]">
                  Профиль обновляется с каждым заказом
                </p>
              </div>
            </div>
            <span className="absolute left-1/2 top-[7px] h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-white/70" />
          </div>
        </div>

        <a href={leadHref} className="mt-2 flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-accent-indigo px-6 text-[17px] font-medium text-white transition-colors hover:bg-[#1618b8]">
          Оставить заявку
        </a>
      </div>
    </section>
  );
}
