import type { CSSProperties, ReactNode } from "react";
import { logoRatio } from "@/lib/catalogue/brands";
import type {
  BrandSingleSpread as BrandSingleSpreadData,
  Filler,
  PageBlock,
  SinglePageBrand,
  WallGroup,
  WallSet,
} from "@/lib/catalogue/brand-single-pages";
import { cn } from "@/lib/utils";
import { TONES } from "./brand-product-page";
import { LogoImage } from "./logo-image";
import { Reveal } from "./motion";
import { Page, PageBody, PageFooter, RunningHead, Spread, type PageSide, type PageTone } from "./page-frame";
import { Photo } from "./photo";

/**
 * THƯƠNG HIỆU MỘT TRANG — mỗi thương hiệu một trang đơn: phần đầu trang (tiêu đề, tên, logo, câu dẫn, số mẫu) giống
 * nhau ở mọi trang; phần dưới là các khối (`PageBlock`) xếp theo bố cục riêng của từng thương hiệu, khai báo ở
 * lib/catalogue/brand-single-pages.ts. Cùng bảng màu theo tông nền (`TONES`) với trang đôi thương hiệu riêng.
 */

const GAP = 8;
const columns = (count: number): CSSProperties => ({ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` });
const twoDigits = (n: number) => String(n).padStart(2, "0");

const LOGO_HEIGHT = 42;
const LOGO_MAX_WIDTH = 176;

/** Ký hiệu quy cách lát nền đặt trước mã: ô đặc = quy cách thứ nhất, ô rỗng = quy cách thứ hai. */
function SizeMark({ index, tone, large = false }: { index: number; tone: PageTone; large?: boolean }) {
  const color = tone === "brand" ? "border-white" : "border-brand-deep";
  const fill = tone === "brand" ? "bg-white" : "bg-brand-deep";
  return <span aria-hidden className={cn("inline-block shrink-0 border", large ? "size-[5px]" : "size-[4px]", color, index === 0 && fill)} />;
}

/** Nhãn quy cách gọn trên một dòng: "300 × 600 mm". */
function SizeTag({ width, height }: { width: number; height: number }) {
  return (
    <span className="whitespace-nowrap font-display font-lining text-[11.5px] font-bold leading-none">
      {width} × {height}
      <span className="ml-0.5 text-[6px] font-semibold">mm</span>
    </span>
  );
}

/** Tên nhóm sản phẩm + đường kẻ mảnh chạy hết bề rộng; `children` (chú giải) nằm giữa. */
function SectionLabel({ title, tone, children }: { title: string; tone: PageTone; children?: ReactNode }) {
  const t = TONES[tone];
  return (
    <div className="flex h-[11px] items-center gap-3">
      <p className={cn("shrink-0 text-[6.5px] font-semibold uppercase leading-none tracking-[0.24em]", t.accent)}>{title}</p>
      {children}
      <span aria-hidden className={cn("h-0 flex-1 border-t", t.hair)} />
    </div>
  );
}

/** Ô nhãn mở đầu một hàng mẫu: vạch kẻ đậm phía trên, quy cách chữ lớn, số lượng mẫu ở đáy ô. */
function LabelCell({ tone, count, children }: { tone: PageTone; count: string; children: ReactNode }) {
  const t = TONES[tone];
  return (
    <div className={cn("flex h-full flex-col justify-between border-t pt-2", t.glyph)}>
      <div>{children}</div>
      <p className={cn("text-[6px] font-medium uppercase leading-none tracking-[0.18em]", t.soft)}>{count}</p>
    </div>
  );
}

/** Phần đầu trang: tiêu đề ngắn, tên thương hiệu và logo; dưới đường kẻ là câu dẫn cùng số lượng mẫu. */
function BrandHeader({ brand, tone }: { brand: SinglePageBrand; tone: PageTone }) {
  const t = TONES[tone];
  const { name, logo } = brand.brand;
  const fill = logo?.fill;
  const ratio = logo ? logoRatio({ logo }) : 1;
  // Logo nền trắng được đệm thêm viền nên giới hạn bề rộng hẹp hơn, để ô logo không lấn át tên thương hiệu.
  const pad = fill ? 0 : 7;
  const logoWidth = Math.min(LOGO_MAX_WIDTH - pad * 4, LOGO_HEIGHT * ratio);
  const logoHeight = logoWidth / ratio;
  const setCount = brand.wall.reduce((total, group) => total + group.sets.length, 0);
  const stats = [
    setCount ? { value: setCount, label: "Bộ ốp tường" } : null,
    brand.floor.tiles.length ? { value: brand.floor.tiles.length, label: "Mẫu lát nền" } : null,
  ].filter((stat): stat is { value: number; label: string } => stat !== null);

  return (
    <header>
      <div className="flex items-end justify-between gap-6 pt-3">
        <div className="min-w-0">
          <p className={cn("text-[6.5px] font-medium uppercase leading-none tracking-[0.28em]", t.accent)}>{brand.tagline}</p>
          <h2 className="mt-3 whitespace-nowrap font-display text-[50px] font-bold uppercase leading-[0.92] tracking-[0.02em]">{name}</h2>
        </div>
        {logo ? (
          <div
            className={cn("mb-1 shrink-0 bg-tile", tone === "light" && !fill && "border border-hairline")}
            style={{ width: logoWidth + pad * 2, height: logoHeight + pad * 2, padding: pad }}
          >
            <LogoImage brand={{ name, logo }} className="block size-full" />
          </div>
        ) : null}
      </div>
      <div className={cn("mt-3.5 h-0.5", t.rule)} />
      <div className="mt-3.5 flex items-start justify-between gap-8">
        <p className="max-w-[345px] text-[10.5px] font-medium leading-[1.5]">{brand.lead}</p>
        <dl className="flex shrink-0">
          {stats.map((stat) => (
            <div key={stat.label} className={cn("border-l pl-3 pr-5 last:pr-0", t.hair)}>
              <dd className="font-display font-lining text-[26px] font-semibold leading-[0.85]">{twoDigits(stat.value)}</dd>
              <dt className={cn("mt-2 whitespace-nowrap text-[6px] font-medium uppercase leading-none tracking-[0.16em]", t.soft)}>{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

/** Khối lấp chỗ trống trong lưới: một ý nổi bật của thương hiệu, hoặc ảnh thương hiệu. */
function FillerBlock({ filler, brand, tone }: { filler: Filler; brand: SinglePageBrand; tone: PageTone }) {
  const t = TONES[tone];
  if (filler.kind === "image") {
    if (!brand.image) return null;
    return (
      <div className="relative size-full overflow-hidden bg-stone">
        <Photo photo={brand.image} fit="cover" sizes="800px" />
      </div>
    );
  }
  const highlight = brand.highlights[filler.highlight];
  if (!highlight) return null;
  return (
    <div className={cn("flex h-full flex-col justify-center border-l pl-4", t.hair)}>
      <p className="font-display text-[14.5px] font-semibold leading-tight">{highlight.title}</p>
      <p className={cn("mt-1.5 text-[7.5px] leading-[1.7]", t.soft)}>{highlight.text}</p>
    </div>
  );
}

/** Hai đoạn giới thiệu; `columnCount` 2 khi dàn ngang trang, 1 khi nằm trong cột hẹp cạnh ảnh. */
function Paragraphs({ brand, tone, columnCount = 2 }: { brand: SinglePageBrand; tone: PageTone; columnCount?: 1 | 2 }) {
  const t = TONES[tone];
  return (
    <div className={cn("text-[8px] leading-[1.75]", t.body)} style={columnCount === 2 ? { columnCount: 2, columnGap: 24 } : undefined}>
      {brand.paragraphs.map((paragraph, i) => (
        <p key={paragraph} className={cn("break-inside-avoid", i > 0 && columnCount === 1 && "mt-2.5")}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

/** Ba ý nổi bật dàn ba cột, cùng kiểu với trang giới thiệu của thương hiệu chính. */
function Highlights({ brand, tone }: { brand: SinglePageBrand; tone: PageTone }) {
  const t = TONES[tone];
  return (
    <ol className="grid grid-cols-3 gap-5">
      {brand.highlights.map((highlight) => (
        <li key={highlight.title} className={cn("border-t pt-2", t.hair)}>
          <p className="font-display text-[13.5px] font-semibold leading-tight">{highlight.title}</p>
          <p className={cn("mt-1 text-[7.5px] leading-[1.65]", t.soft)}>{highlight.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Ảnh thương hiệu bên trái, hai đoạn giới thiệu bên phải; ảnh cao bằng đúng cột chữ. */
function Feature({ brand, tone }: { brand: SinglePageBrand; tone: PageTone }) {
  if (!brand.image) return <Paragraphs brand={brand} tone={tone} />;
  return (
    <div className="grid grid-cols-[1fr_178px] gap-5">
      <div className="relative min-h-[150px] overflow-hidden bg-stone">
        <Photo photo={brand.image} fit="cover" sizes="800px" />
      </div>
      <div className="self-center">
        <Paragraphs brand={brand} tone={tone} columnCount={1} />
      </div>
    </div>
  );
}

/** Khung một bộ gạch ốp: ảnh ghép sẵn, hoặc các viên rời xếp chồng từ trên xuống. */
function WallSetFrame({ set, aspect, tone, style }: { set: WallSet; aspect: string; tone: PageTone; style?: CSSProperties }) {
  const t = TONES[tone];
  return (
    <div
      role="img"
      aria-label={`Bộ gạch ốp ${set.codes.join(", ")}`}
      className={cn("relative flex flex-col overflow-hidden border", t.photoFrame)}
      style={{ aspectRatio: aspect, ...style }}
    >
      {set.images.map((image) => (
        <div key={image.src} className="relative min-h-0 flex-1">
          <Photo photo={image} fit={image.fit ?? "contain"} sizes="240px" />
        </div>
      ))}
    </div>
  );
}

/** Mã của một bộ ốp tường, mỗi viên một dòng. */
function SetCodes({ set, tone, className, style }: { set: WallSet; tone: PageTone; className?: string; style?: CSSProperties }) {
  const t = TONES[tone];
  return (
    <p className={cn("font-lining text-[6px] leading-[1.4] tracking-[0.02em]", t.soft, className)} style={style}>
      {set.codes.map((code, line) => (
        <span key={`${code}-${line}`} className="block whitespace-nowrap">
          {code}
        </span>
      ))}
    </p>
  );
}

/** Tỷ lệ khung của một bộ ba viên chữ nhật xếp chồng: rộng = cạnh dài, cao = 3 × cạnh ngắn. */
const setAspect = (group: WallGroup) => `${Math.max(group.width, group.height)} / ${Math.min(group.width, group.height) * 3}`;

/**
 * Gạch ốp tường trên MỘT hàng: mỗi quy cách là một cụm liền nhau có vạch kẻ và nhãn phía trên;
 * ba hàng lưới thẳng nhau (nhãn — khung ảnh — mã). `filler` chiếm các cột còn trống bên phải.
 */
function WallInline({ brand, tone, cols, filler }: { brand: SinglePageBrand; tone: PageTone; cols: number; filler?: Filler }) {
  const t = TONES[tone];
  const cells: ReactNode[] = [];
  let column = 1;
  for (const group of brand.wall) {
    cells.push(
      <div
        key={`${group.id}-tag`}
        className={cn("flex border-t pt-[6px]", t.glyph)}
        style={{ gridColumn: `${column} / span ${group.sets.length}`, gridRow: 1 }}
      >
        <SizeTag width={group.width} height={group.height} />
      </div>,
    );
    group.sets.forEach((set, i) => {
      cells.push(
        <WallSetFrame key={`${group.id}-${i}`} set={set} aspect={setAspect(group)} tone={tone} style={{ gridColumn: column + i, gridRow: 2 }} />,
        <SetCodes key={`${group.id}-${i}-codes`} set={set} tone={tone} style={{ gridColumn: column + i, gridRow: 3 }} />,
      );
    });
    column += group.sets.length;
  }
  const free = cols - (column - 1);

  return (
    <div className="grid" style={{ ...columns(cols), columnGap: GAP, rowGap: 6 }}>
      {cells}
      {filler && free >= 2 ? (
        <div style={{ gridColumn: `${column} / -1`, gridRow: filler.kind === "image" ? 2 : "2 / 4" }}>
          <FillerBlock filler={filler} brand={brand} tone={tone} />
        </div>
      ) : null}
    </div>
  );
}

/** Gạch ốp tường, MỖI QUY CÁCH MỘT HÀNG: ô đầu hàng là ô nhãn quy cách, các bộ nối tiếp bên phải. */
function WallRows({ brand, tone, cols }: { brand: SinglePageBrand; tone: PageTone; cols: number }) {
  const cells: ReactNode[] = [];
  const perRow = cols - 1;
  let row = 1;
  brand.wall.forEach((group, groupIndex) => {
    const lastGroup = groupIndex === brand.wall.length - 1;
    for (let start = 0; start < group.sets.length; start += perRow) {
      const chunk = group.sets.slice(start, start + perRow);
      const lastRow = lastGroup && start + perRow >= group.sets.length;
      if (start === 0) {
        cells.push(
          <div key={`${group.id}-label`} style={{ gridColumn: 1, gridRow: row }}>
            <LabelCell tone={tone} count={`${twoDigits(group.sets.length)} bộ`}>
              <p className="font-display font-lining text-[19px] font-bold leading-[1.05]">
                {group.width}
                <br />× {group.height}
                <span className="ml-1 text-[7px] font-semibold">mm</span>
              </p>
            </LabelCell>
          </div>,
        );
      }
      chunk.forEach((set, i) => {
        cells.push(
          <WallSetFrame key={`${group.id}-${start + i}`} set={set} aspect={setAspect(group)} tone={tone} style={{ gridColumn: 2 + i, gridRow: row }} />,
          <SetCodes
            key={`${group.id}-${start + i}-codes`}
            set={set}
            tone={tone}
            className={lastRow ? undefined : "pb-2.5"}
            style={{ gridColumn: 2 + i, gridRow: row + 1 }}
          />,
        );
      });
      row += 2;
    }
  });

  return (
    <div className="grid" style={{ ...columns(cols), columnGap: GAP, rowGap: 6 }}>
      {cells}
    </div>
  );
}

/** Chú giải quy cách lát nền nằm trên đường kẻ của nhãn nhóm. */
function FloorLegend({ brand, tone }: { brand: SinglePageBrand; tone: PageTone }) {
  const { sizes } = brand.floor;
  return (
    <span className="flex shrink-0 items-center gap-3">
      {sizes.map((size, index) => (
        <span key={size.id} className="flex items-center gap-1">
          {sizes.length > 1 ? <SizeMark index={index} tone={tone} large /> : null}
          <SizeTag width={size.width} height={size.height} />
        </span>
      ))}
    </span>
  );
}

/**
 * Lưới gạch lát nền: mỗi viên một ô vuông, mã ghi bên dưới (kèm ký hiệu quy cách khi có hai quy cách).
 * `labelCell`: ô đầu tiên là ô nhãn quy cách. `filler` lấp các ô còn trống ở hàng cuối.
 */
function FloorGrid({
  brand,
  tone,
  cols,
  labelCell,
  filler,
}: {
  brand: SinglePageBrand;
  tone: PageTone;
  cols: number;
  labelCell?: boolean;
  filler?: Filler;
}) {
  const t = TONES[tone];
  const { tiles, sizes } = brand.floor;
  const marked = sizes.length > 1;
  const used = tiles.length + (labelCell ? 1 : 0);
  const free = (cols - (used % cols)) % cols;

  return (
    <div className="grid" style={{ ...columns(cols), columnGap: GAP, rowGap: 8 }}>
      {labelCell ? (
        <div style={{ aspectRatio: "1 / 1" }}>
          <LabelCell tone={tone} count={`${twoDigits(tiles.length)} mẫu`}>
            <div className="flex flex-col gap-1.5">
              {sizes.map((size, index) => (
                <p key={size.id} className="flex items-center gap-1.5 whitespace-nowrap font-display font-lining text-[13px] font-bold leading-none">
                  {marked ? <SizeMark index={index} tone={tone} large /> : null}
                  {size.width} × {size.height}
                </p>
              ))}
              <p className="text-[7px] font-semibold leading-none">mm</p>
            </div>
          </LabelCell>
        </div>
      ) : null}
      {tiles.map((tile) => (
        <figure key={tile.image.src} className="m-0 min-w-0">
          <div
            role="img"
            aria-label={`Gạch ${tile.codes.map((entry) => entry.code).join(", ")}`}
            className={cn("relative overflow-hidden border", t.photoFrame)}
            style={{ aspectRatio: "1 / 1" }}
          >
            <Photo photo={tile.image} fit={tile.image.fit ?? "cover"} sizes="260px" />
          </div>
          <figcaption className={cn("mt-[6px] font-lining text-[6px] leading-[1.4]", t.soft)}>
            {tile.codes.map((entry) => (
              <span key={entry.code + entry.size} className="flex items-center gap-[3px] whitespace-nowrap">
                {marked ? <SizeMark index={entry.size} tone={tone} /> : null}
                {entry.code}
              </span>
            ))}
          </figcaption>
        </figure>
      ))}
      {filler && free >= 2 ? (
        <div style={{ gridColumn: `span ${free}` }}>
          <FillerBlock filler={filler} brand={brand} tone={tone} />
        </div>
      ) : null}
    </div>
  );
}

/** Một khối của trang; khối không có dữ liệu (ví dụ thương hiệu không có gạch ốp tường) tự ẩn. */
function Block({ block, brand, tone }: { block: PageBlock; brand: SinglePageBrand; tone: PageTone }) {
  switch (block.kind) {
    case "paragraphs":
      return <Paragraphs brand={brand} tone={tone} />;
    case "highlights":
      return <Highlights brand={brand} tone={tone} />;
    case "feature":
      return <Feature brand={brand} tone={tone} />;
    case "wall":
      if (!brand.wall.length) return null;
      return (
        <section aria-label="Gạch ốp tường">
          <SectionLabel title="Gạch ốp tường" tone={tone} />
          <div className="mt-2.5">
            {block.rows ? (
              <WallRows brand={brand} tone={tone} cols={block.cols} />
            ) : (
              <WallInline brand={brand} tone={tone} cols={block.cols} filler={block.filler} />
            )}
          </div>
        </section>
      );
    case "floor":
      if (!brand.floor.tiles.length) return null;
      return (
        <section aria-label="Gạch lát nền">
          <SectionLabel title="Gạch lát nền" tone={tone}>
            {block.labelCell ? null : <FloorLegend brand={brand} tone={tone} />}
          </SectionLabel>
          <div className="mt-2.5">
            <FloorGrid brand={brand} tone={tone} cols={block.cols} labelCell={block.labelCell} filler={block.filler} />
          </div>
        </section>
      );
  }
}

/** Một trang đơn của một thương hiệu. */
function BrandSinglePage({ brand, side, tone, folio }: { brand: SinglePageBrand; side: PageSide; tone: PageTone; folio: string }) {
  const { name } = brand.brand;
  return (
    <Page side={side} tone={tone}>
      <RunningHead side={side} label={name} tone={tone} />

      <PageBody side={side}>
        <article aria-label={name} className="flex h-full flex-col">
          <Reveal>
            <BrandHeader brand={brand} tone={tone} />
          </Reveal>
          <div data-blocks className="mt-5 flex min-h-0 flex-1 flex-col justify-between">
            {brand.blocks.map((block, i) => (
              <Reveal key={`${block.kind}-${i}`} delay={0.1 + i * 0.08} y={6}>
                <Block block={block} brand={brand} tone={tone} />
              </Reveal>
            ))}
          </div>
        </article>
      </PageBody>

      <PageFooter side={side} folio={folio} label={name} tone={tone} />
    </Page>
  );
}

/** Trang đôi ghép hai thương hiệu, mỗi thương hiệu một trang. `tone` do entries.tsx gán xen kẽ như các trang thương hiệu riêng. */
export function BrandSingleSpread({ spread, tone = "light" }: { spread: BrandSingleSpreadData; tone?: PageTone }) {
  return (
    <Spread>
      <BrandSinglePage brand={spread.pages[0]} side="left" tone={tone} folio={spread.folio[0]} />
      <BrandSinglePage brand={spread.pages[1]} side="right" tone={tone} folio={spread.folio[1]} />
    </Spread>
  );
}
