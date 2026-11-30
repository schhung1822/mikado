import { companyFolio } from "@/lib/catalogue/contents";
import { brandOverview, companyProfile, leadership, type Leader } from "@/lib/catalogue/company-profile";
import { cn } from "@/lib/utils";
import { CompanyLogo } from "./company-logo";
import { Reveal } from "./motion";
import { Page, PageBody, PageFooter, RunningHead, Spread } from "./page-frame";
import { Photo } from "./photo";

/** Trang trái — giới thiệu công ty, Giám đốc và dấu ấn vận hành của nhà máy. */
function CompanyPage() {
  const { eyebrow, title, lead, founded, image, performanceTitle, director, performance } = companyProfile;
  return (
    <Page side="left">
      <div aria-hidden className="absolute right-0 top-0 h-[116px] w-[168px] bg-gradient-to-b from-brand-light/85 via-brand-tint/45 to-transparent" />
      <RunningHead side="left" label="Giới thiệu" />

      <PageBody side="left">
        {/* Tiêu đề + logo, khép lại bằng một đường kẻ xanh đậm. */}
        <Reveal className="pt-3">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[6.5px] font-medium uppercase tracking-[0.28em] text-brand-deep">{eyebrow}</p>
              <h2 className="mt-3 max-w-[340px] font-display text-[38px] font-bold uppercase leading-[0.94] tracking-[0.015em] text-ink">{title}</h2>
            </div>
            <div className="mb-1 shrink-0">
              <CompanyLogo width={118} />
            </div>
          </div>
          <div className="mt-4 h-px bg-brand-deep" />
        </Reveal>

        {/* Mốc năm + câu dẫn. */}
        <Reveal delay={0.08} className="mt-5 grid grid-cols-[auto_1fr] items-center gap-5">
          <div className="border-r border-hairline pr-5">
            <p className="font-lining text-[42px] font-semibold leading-[0.82] text-brand-deep">{founded.value}</p>
            <p className="mt-2.5 text-[6px] font-semibold uppercase tracking-[0.22em] text-ink-soft">{founded.label}</p>
          </div>
          <p className="text-[10px] text-justify font-medium leading-[1.75] text-ink">{lead}</p>
        </Reveal>

        {/* Thẻ Giám đốc: chân dung chiếm trọn chiều cao thẻ, nội dung bên phải. */}
        <Reveal delay={0.16} className="mt-6">
          <div className="mt-3 grid grid-cols-[150px_1fr]">
            <div className="relative bg-stone">
              <Photo photo={director.photo} sizes="300px" />
            </div>
            <div className="min-w-0 px-5 pb-4 pt-[18px]">
              <h3 className="font-display text-[25px] font-bold uppercase leading-none text-ink">{director.name}</h3>
              <p className="mt-2 text-[6.5px] font-semibold uppercase leading-[1.55] tracking-[0.14em] text-brand">{director.role}</p>
              <p className="mt-3 text-[9px] leading-[1.65] text-ink-soft">{director.introduction}</p>
              <div className="mt-3 border-t border-hairline pt-3">
                <p className="flex items-center gap-2 text-[6px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
                  <span aria-hidden className="h-[5px] w-[5px] bg-brand" />
                  Định hướng điều hành
                </p>
                <p className="mt-2 text-[8.5px] leading-[1.6] text-ink">{director.management}</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Dấu ấn vận hành: ảnh nhà máy để lộ trọn vẹn, số liệu đặt trực tiếp trên ảnh ở mép dưới. */}
        <Reveal delay={0.26} className="mt-6">
          <figure className="relative m-0 h-[246px] overflow-hidden bg-stone">
            <Photo photo={image} sizes="1010px" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-night/95 via-brand-night/55 via-30% to-transparent to-60%" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-brand-night/70 via-transparent via-40% to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-5 text-white">
              <p className="text-[6.5px] font-semibold uppercase tracking-[0.24em] text-white/85">{performanceTitle}</p>
              <div className="mt-3.5 grid grid-cols-[1fr_1fr_1.2fr] gap-4">
                {performance.map((item, index) => (
                  <div key={item.label} className={cn(index > 0 && "border-l border-white/40 pl-4")}>
                    <p className="flex items-baseline gap-1.5 whitespace-nowrap">
                      <span className="text-[8.5px] font-medium text-white/85">{item.prefix}</span>
                      <span className="font-lining text-[30px] font-bold leading-[0.85]">{item.value}</span>
                      <span className="text-[8.5px] font-medium text-white/85">{item.unit}</span>
                    </p>
                    <p className="mt-2.5 whitespace-nowrap text-[7px] font-medium leading-none text-white/80">{item.label}</p>
                  </div>
                ))}
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </PageBody>

      <PageFooter side="left" folio={companyFolio[0]} label="Giới thiệu" />
    </Page>
  );
}

/** Một thẻ lãnh đạo: ảnh chân dung 3 : 4 (khung trống nếu chưa có ảnh), tên và chức danh. */
function LeaderCard({ leader, index }: { leader: Leader; index: number }) {
  const { photo } = leader;
  return (
    <figure className={cn("m-0 min-w-0", index === 1 && "mt-5", index === 2 && "mt-10")}>
      <div
        role="img"
        aria-label={photo ? photo.alt : `Khung ảnh trống, chân dung ${leader.name}`}
        className={cn("relative w-full overflow-hidden border", photo ? "border-white/40 bg-tile" : "border-white/25 bg-white/[0.07]")}
        style={{ aspectRatio: "3 / 4" }}
      >
        {photo ? (
          <Photo photo={photo} fit={photo.fit ?? "cover"} sizes="320px" />
        ) : (
          <>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,transparent_48%,rgba(255,255,255,0.045)_48%,rgba(255,255,255,0.045)_52%,transparent_52%,transparent_100%)] bg-[length:22px_22px]" />
            <span className="absolute left-4 top-4 font-display font-lining text-[34px] font-semibold leading-none text-white/15">0{index + 1}</span>
            <div className="absolute inset-x-4 bottom-4 border-t border-white/25 pt-2">
              <p className="text-[5px] font-medium uppercase tracking-[0.18em] text-white/45">Ảnh chân dung</p>
            </div>
          </>
        )}
      </div>
      <figcaption className="mt-3 border-t border-brand-light/70 pt-2.5">
        <p className="text-[13px] font-bold leading-tight">{leader.name}</p>
        <p className="mt-1.5 text-[6.5px] font-medium uppercase leading-[1.6] tracking-[0.16em] text-white/75">{leader.role}</p>
      </figcaption>
    </figure>
  );
}

/** Trang phải (nền xanh) — ban lãnh đạo: tiêu đề, câu dẫn, ba thẻ chân dung và thông điệp. */
export function ArchivedLeadershipPage() {
  const { eyebrow, title, lead, leaders, message, priorities } = leadership;
  return (
    <Page side="right" tone="brand">
      <div aria-hidden className="absolute -right-8 top-8 font-display font-lining text-[205px] font-bold leading-none text-white/[0.035]">05</div>
      <RunningHead side="right" label="Ban lãnh đạo" tone="brand" />

      <PageBody side="right">
        <Reveal className="pt-3">
          <div className="grid grid-cols-[0.72fr_1.28fr] items-end gap-6">
            <div>
              <p className="text-[6.5px] font-medium uppercase tracking-[0.28em] text-brand-tint">{eyebrow}</p>
              <h2 className="mt-3 font-display text-[38px] font-bold uppercase leading-[0.94] tracking-[0.015em]">{title}</h2>
            </div>
            <p className="border-l border-white/30 pl-4 text-[10px] text-justify leading-[1.65] text-white/72">{lead}</p>
          </div>
          <div className="mt-5 h-px bg-white/35" />
        </Reveal>

        <Reveal delay={0.16} className="mt-6">
          <div className="grid grid-cols-3 items-start gap-4">
            {leaders.map((leader, index) => (
              <LeaderCard key={leader.name} leader={leader} index={index} />
            ))}
          </div>
        </Reveal>

        {message.quote.trim() ? (
          <Reveal delay={0.28} className="mt-6">
            <figure className="m-0 grid grid-cols-[28px_1fr_auto] items-start gap-3 border-y border-white/20 bg-white/[0.035] px-4 py-4">
              <span aria-hidden className="font-display text-[38px] font-bold leading-[0.8] text-brand-light">“</span>
              <blockquote className="m-0">
                <p className="text-[12px] font-medium italic leading-[1.55] text-white/90">{message.quote}</p>
              </blockquote>
              {message.by ? (
                <figcaption className="pt-1 text-[5.5px] font-medium uppercase tracking-[0.18em] text-brand-tint">{message.by}</figcaption>
              ) : null}
            </figure>
          </Reveal>
        ) : null}

        <Reveal delay={0.34} className="mt-4">
          <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-brand-tint">Trọng tâm điều hành</p>
          <div className="mt-5 grid grid-cols-3 gap-4">
            {priorities.map((priority) => (
              <div key={priority.title} className="border-l border-white/30 pl-3">
                <p className="text-[10px] font-medium uppercase leading-tight text-white">{priority.title}</p>
                <p className="mt-1.5 text-[8px] leading-[1.5] text-white/58">{priority.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </PageBody>

      <PageFooter side="right" folio={companyFolio[1]} label="Ban lãnh đạo" tone="brand" />
    </Page>
  );
}

/** Trang 05 tạm thời — tổng quan các nhãn hiệu trong hệ thống MIKADO-MT. */
function BrandOverviewPage() {
  const { eyebrow, title, introduction, image, closing } = brandOverview;

  return (
    <Page side="right" className="bg-white">
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 w-[58px] bg-gradient-to-b from-brand-light via-brand-tint/65 to-transparent"
      />

      <PageBody side="right" style={{ paddingRight: 82 }}>
        <Reveal className="pt-2">
          <p className="font-display text-[22px] font-bold uppercase leading-none text-ink">{eyebrow}</p>
          <h2 className="mt-2 font-display text-[32px] font-bold uppercase leading-none tracking-[0.01em] text-ink">{title}</h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-7">
          <p className="max-w-[440px] text-[10px] text-justify leading-[1.85] text-ink-soft">{introduction}</p>
        </Reveal>

        <Reveal delay={0.18} className="relative mx-auto mt-7 h-[390px] w-[390px]">
          <Photo photo={image} sizes="780px" fit="contain" />
        </Reveal>

        <Reveal delay={0.26} className="mt-6">
          <p className="max-w-[440px] text-[10px] text-justify leading-[1.85] text-ink-soft">{closing}</p>
        </Reveal>
      </PageBody>

      <PageFooter side="right" folio={companyFolio[1]} label="Các nhãn hiệu" />
    </Page>
  );
}

/** Trang đôi giới thiệu công ty (trái) và tổng quan các nhãn hiệu (phải). */
export function CompanySpread() {
  return (
    <Spread>
      <CompanyPage />
      <BrandOverviewPage />
    </Spread>
  );
}
