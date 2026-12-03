import { logoRatio } from "@/lib/catalogue/brands";
import { isWallGroup, spreadSamples, type BrandProductPage, type Sample, type SizeGroup } from "@/lib/catalogue/products";
import { cn } from "@/lib/utils";
import { LogoImage } from "./logo-image";
import { Reveal } from "./motion";
import { Page, PageBody, PageFooter, RunningHead, Spread, type PageTone } from "./page-frame";
import { Photo } from "./photo";

/**
 * Màu theo tông nền. Tông "light" = chữ đậm trên giấy trắng; tông "brand" = chữ trắng trên nền xanh thương hiệu.
 * Các trang sản phẩm thương hiệu xen kẽ hai tông (xem entries.tsx).
 */
export const TONES = {
  light: {
    soft: "text-ink-soft",
    accent: "text-brand-deep",
    body: "text-ink",
    rule: "bg-brand",
    strong: "border-ink",
    hair: "border-hairline",
    frame: "border-hairline bg-stone/70",
    photoFrame: "border-hairline bg-tile",
    glyph: "border-ink",
  },
  brand: {
    soft: "text-white/75",
    accent: "text-brand-tint",
    body: "text-white",
    rule: "bg-white",
    strong: "border-white/80",
    hair: "border-white/25",
    frame: "border-white/35 bg-white/10",
    photoFrame: "border-white/40 bg-tile",
    glyph: "border-white",
  },
} satisfies Record<PageTone, Record<string, string>>;

/**
 * Lưới mẫu chia 5 cột trên bề rộng trang: gạch ốp tường một hàng 5 bộ, gạch lát nền hai hàng × 5 mẫu.
 * Số mẫu của mỗi quy cách (5 / 10) khai báo ở `SPREAD_SAMPLE_COUNT` trong lib/catalogue/products.ts.
 */
const GRID_COLUMNS = 5;
const GRID_GAP = 12;

/** Số viên của một ảnh ghép xếp chồng khi mẫu không khai báo `tiles`. */
const STACK_TILES = 3;

/** Tỷ lệ khung của một ô mẫu — đúng tỷ lệ viên gạch: vuông thì 1:1, chữ nhật 1:2 (dọc hoặc xoay ngang). */
function tileAspect(group: SizeGroup, tiles = STACK_TILES) {
  const long = Math.max(group.width, group.height);
  const short = Math.min(group.width, group.height);
  if (group.width === group.height) return "1 / 1";
  // Ảnh ghép các viên chữ nhật xếp chồng: rộng = cạnh dài, cao = số viên × cạnh ngắn (mặc định 3 viên).
  if (group.stacked) return `${long} / ${short * tiles}`;
  return group.orientation === "landscape" ? `${long} / ${short}` : `${short} / ${long}`;
}

/**
 * Ô ghép nhiều hơn 3 viên cao hơn các ô cùng hàng: phần cao thêm NHÔ LÊN khoảng trống bên phải nhãn quy cách
 * (margin âm tính theo bề rộng cột) để đáy khung và dòng mã vẫn thẳng hàng, và hàng không dài thêm xuống dưới.
 */
function tileRise(group: SizeGroup, tiles = STACK_TILES) {
  if (!group.stacked || tiles <= STACK_TILES) return undefined;
  const long = Math.max(group.width, group.height);
  const short = Math.min(group.width, group.height);
  return `${(-(tiles - STACK_TILES) * short * 100) / long}%`;
}

/**
 * Nhãn quy cách mô phỏng hình viên gạch: gạch vuông dùng khung vuông, gạch chữ nhật dùng khung chữ nhật.
 * Cạnh phải được ngắt để tên kích thước và thông tin ứng dụng nằm trong khoảng hở như tài liệu tham khảo.
 */
function SizeSpecLabel({ group, tone }: { group: SizeGroup; tone: PageTone }) {
  const t = TONES[tone];
  const square = group.width === group.height;
  const landscape = !square && group.orientation === "landscape";
  const shapeWidth = square ? 72 : landscape ? 102 : 48;
  const shapeHeight = square ? 72 : landscape ? 68 : 96;
  const textLeft = Math.round(shapeWidth * (landscape ? 0.5 : 0.42));
  const detailsLeft = shapeWidth + 10;
  const details = [
    group.application ? { name: "Ứng dụng", value: group.application } : null,
    group.finish ? { name: "Bề mặt", value: group.finish } : null,
  ].filter((detail): detail is { name: string; value: string } => detail !== null);

  return (
    <div className="relative min-w-0" style={{ height: shapeHeight, minWidth: 195 }}>
      <span
        aria-hidden
        className={cn("absolute left-0 top-0 border-y-1 border-l-1", t.glyph)}
        style={{ width: shapeWidth, height: shapeHeight }}
      >
        <span className={cn("absolute right-0 top-0 h-[6px] border-r-1", t.glyph)} />
        <span className={cn("absolute bottom-0 right-0 border-r-1", t.glyph)} style={{ height: Math.round(shapeHeight * 0.46) }} />
      </span>

      <div className="absolute top-[5px] whitespace-nowrap" style={{ left: textLeft }}>
        <p className="font-lining text-[21px] font-bold leading-none">
          {group.width} × {group.height}
          <span className="ml-1 text-[8px] font-semibold">mm</span>
        </p>
      </div>

      {details.length ? (
        <dl className={cn("absolute bottom-[4px] space-y-[2px] text-[7px] leading-[1.35]", t.soft)} style={{ left: detailsLeft }}>
          {details.map((detail) => (
            <div key={detail.name} className="whitespace-nowrap">
              <dt className="inline">{detail.name}: </dt>
              <dd className="inline">{detail.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}

/** Một ô mẫu. Chưa có ảnh: khung trống. Có ảnh: ảnh nằm đúng khung (mặc định hiển thị nguyên ảnh, không crop). */
function SampleTile({
  sample,
  aspect,
  rise,
  label,
  tone,
}: {
  sample: Sample;
  aspect: string;
  rise?: string;
  label: string;
  tone: PageTone;
}) {
  const { image, code, codes } = sample;
  const lines = codes ?? (code ? [code] : []);
  const t = TONES[tone];
  return (
    <figure className="m-0 min-w-0 self-start" style={rise ? { marginTop: rise } : undefined}>
      <div
        role="img"
        aria-label={image ? image.alt : `Khung ảnh trống, gạch ${label} mm`}
        className={cn("relative w-full overflow-hidden border", image ? t.photoFrame : t.frame)}
        style={{ aspectRatio: aspect }}
      >
        {image ? <Photo photo={image} fit={image.fit ?? "contain"} sizes="200px" /> : null}
      </div>
      {lines.length ? (
        <figcaption className={cn("mt-1.5 font-lining text-[6.5px] leading-[1.4] tracking-[0.04em]", t.soft)}>
          {lines.map((line, i) => (
            <span key={`${line}-${i}`} className="block">
              {line}
            </span>
          ))}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Một quy cách: nhãn kích thước phía trên, bên dưới là lưới 5 cột với đúng số mẫu của quy cách đó. */
function SizeSection({ group, tone }: { group: SizeGroup; tone: PageTone }) {
  const label = `${group.width} × ${group.height}`;
  return (
    <section aria-label={`Gạch ${label} mm`}>
      <SizeSpecLabel group={group} tone={tone} />
      <div
        className="mt-3 grid"
        style={{ gridTemplateColumns: `repeat(${GRID_COLUMNS}, minmax(0, 1fr))`, columnGap: GRID_GAP, rowGap: 10 }}
      >
        {spreadSamples(group).map((sample, i) => (
          <SampleTile
            key={i}
            sample={sample}
            aspect={tileAspect(group, sample.tiles)}
            rise={tileRise(group, sample.tiles)}
            label={label}
            tone={tone}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * Các quy cách của một trang, xếp từ trên xuống trong phần còn lại của trang: quy cách cuối sát lề dưới,
 * khoảng trống còn lại chia đều phía trên từng quy cách (phần tử rỗng đầu tiên nhận khoảng trống trên cùng).
 */
function GroupStack({ groups, tone }: { groups: SizeGroup[]; tone: PageTone }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-5 pb-1.5">
      <span aria-hidden />
      {groups.map((group, i) => (
        <Reveal key={group.id} delay={0.2 + i * 0.1} y={6}>
          <SizeSection group={group} tone={tone} />
        </Reveal>
      ))}
    </div>
  );
}

const LOGO_HEIGHT = 46;
const LOGO_MAX_WIDTH = 190;

/** Tên thương hiệu; logo (nếu có) đặt bên phải, đúng tỷ lệ gốc, trên mảng trắng để giữ nguyên màu ở cả hai tông nền. */
function BrandHeading({ page, tone }: { page: BrandProductPage; tone: PageTone }) {
  const { brand, about } = page;
  const t = TONES[tone];
  const compactName = brand.name.length > 10;
  const fill = brand.logo?.fill;
  const ratio = brand.logo ? logoRatio({ logo: brand.logo }) : 1;
  const logoWidth = Math.min(LOGO_MAX_WIDTH, LOGO_HEIGHT * ratio);
  const logoHeight = logoWidth / ratio; // đúng tỷ lệ logo nên logo phủ kín ô mà không bị cắt
  const pad = fill ? 0 : 8;
  return (
    <div className="flex items-end justify-between gap-6 pt-3">
      <div>
        <p className={cn("text-[6.5px] font-medium uppercase tracking-[0.28em]", t.accent)}>{about.eyebrow}</p>
        <h2
          className={cn(
            "mt-2.5 whitespace-nowrap font-display font-bold uppercase leading-[0.98] tracking-[0.02em]",
            compactName ? "text-[48px]" : "text-[62px]",
          )}
        >
          {brand.name}
        </h2>
      </div>
      {brand.logo ? (
        <div
          className={cn("mb-1 shrink-0 bg-tile", tone === "light" && !fill && "border border-hairline")}
          style={{ width: logoWidth + pad * 2, height: logoHeight + pad * 2, padding: pad }}
        >
          <LogoImage brand={{ name: brand.name, logo: brand.logo }} className="block size-full" />
        </div>
      ) : null}
    </div>
  );
}

/** Trang trái — tên thương hiệu, logo, một câu dẫn ngắn; bên dưới là gạch ốp tường theo từng quy cách. */
function WallPage({ page, tone }: { page: BrandProductPage; tone: PageTone }) {
  const { about, brand, products } = page;
  const t = TONES[tone];
  const groups = products.groups.filter((group) => isWallGroup(group) && group.samples.length > 0);
  return (
    <Page side="left" tone={tone}>
      <RunningHead side="left" label={brand.name} tone={tone} />

      <PageBody side="left">
        <div className="flex h-full flex-col">
          <Reveal>
            <BrandHeading page={page} tone={tone} />
          </Reveal>

          <Reveal delay={0.08} className="mt-4">
            <div className={cn("h-0.5", t.rule)} />
          </Reveal>

          {about.lead ? (
            <Reveal delay={0.14} className="mt-3.5">
              <p className="text-[10.5px] font-medium leading-normal">{about.lead}</p>
            </Reveal>
          ) : null}

          <GroupStack groups={groups} tone={tone} />
        </div>
      </PageBody>

      <PageFooter side="left" folio={page.folio[0]} label={brand.name} tone={tone} />
    </Page>
  );
}

/** Trang phải — tiêu đề phần sản phẩm và gạch lát nền theo từng quy cách. */
function FloorPage({ page, tone }: { page: BrandProductPage; tone: PageTone }) {
  const { products, brand } = page;
  const t = TONES[tone];
  const groups = products.groups.filter((group) => !isWallGroup(group) && group.samples.length > 0);
  return (
    <Page side="right" tone={tone}>
      <RunningHead side="right" label={products.title} tone={tone} />

      <PageBody side="right">
        <div className="flex h-full flex-col">
          <Reveal className="pt-2">
            <h3 className="font-display text-[24px] font-bold uppercase leading-none tracking-[0.02em]">{products.title}</h3>
            <div className={cn("mt-2 h-0.5", t.rule)} />
          </Reveal>

          <GroupStack groups={groups} tone={tone} />
        </div>
      </PageBody>

      <PageFooter side="right" folio={page.folio[1]} label={brand.name} tone={tone} />
    </Page>
  );
}

/**
 * Template trang đôi sản phẩm của một thương hiệu — ít chữ, ưu tiên ảnh mẫu:
 * trái = tên thương hiệu, câu dẫn và gạch ốp tường (mỗi quy cách 5 bộ);
 * phải = gạch lát nền (mỗi quy cách 10 mẫu). Mỗi quy cách có nhãn kích thước kèm ứng dụng / bề mặt.
 * Dữ liệu ở lib/catalogue/products.ts. `tone` do entries.tsx gán xen kẽ ("light" / "brand") theo thứ tự thương hiệu.
 * Hai trang là hai trang đơn độc lập, chỉ ghép khi xem desktop.
 */
export function BrandProductSpread({ page, tone = "light" }: { page: BrandProductPage; tone?: PageTone }) {
  return (
    <Spread>
      <WallPage page={page} tone={tone} />
      <FloorPage page={page} tone={tone} />
    </Spread>
  );
}
