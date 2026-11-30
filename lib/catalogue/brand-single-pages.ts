import { brands } from "./brands";
import { singlePageBrandSpreads, singlePageFolio, type Folio } from "./contents";
import { brandPageById, type BrandProductPage } from "./products";
import type { PhotoRef } from "./types";

/**
 * THƯƠNG HIỆU MỘT TRANG — mỗi thương hiệu chiếm trọn một trang đơn, hai thương hiệu ghép thành một trang đôi.
 *
 * Thương hiệu nào nằm trang nào: `singlePageBrandSpreads` trong contents.ts. Nội dung (tên, logo, câu dẫn, đoạn
 * giới thiệu, ý nổi bật, mẫu gạch) lấy nguyên từ dữ liệu thương hiệu trong products.ts — sửa ở đó là trang đổi theo.
 * File này chỉ gom dữ liệu cho vừa một trang và khai báo BỐ CỤC riêng của từng thương hiệu (`LAYOUTS`).
 *
 * Giữ đủ mọi mẫu gạch. Mẫu lát nền dùng chung ảnh cho hai quy cách 600 × 600 và 800 × 800 chỉ hiện MỘT ô,
 * ghi cả hai mã (ô đặc = quy cách thứ nhất, ô rỗng = quy cách thứ hai).
 */

/** Một bộ gạch ốp tường: thường là một ảnh ghép 3 viên; nếu là 3 ảnh rời thì xếp chồng theo thứ tự. */
export interface WallSet {
  images: PhotoRef[];
  /** Mã từng viên, từ trên xuống. */
  codes: string[];
}

export interface WallGroup {
  id: string;
  width: number;
  height: number;
  sets: WallSet[];
}

export interface FloorTile {
  image: PhotoRef;
  /** Mã theo từng quy cách; `size` là vị trí trong `SinglePageBrand.floor.sizes`. */
  codes: { size: number; code: string }[];
}

/** Khối lấp các ô còn trống trong lưới mẫu: một ý nổi bật (vị trí trong `highlights`) hoặc ảnh thương hiệu. */
export type Filler = { kind: "note"; highlight: number } | { kind: "image" };

/**
 * Các khối xếp từ trên xuống bên dưới phần đầu trang (tên, logo, câu dẫn). Khối đầu sát phần đầu trang,
 * khối cuối sát lề dưới, khoảng trống còn lại chia đều giữa các khối.
 * Lưới mẫu chia `cols` cột trên bề rộng trang: ít cột thì ô lớn. Thêm nhiều mẫu thì tăng `cols` hoặc bỏ bớt khối chữ.
 */
export type PageBlock =
  /** Hai đoạn giới thiệu, dàn hai cột. */
  | { kind: "paragraphs" }
  /** Ba ý nổi bật, dàn ba cột. */
  | { kind: "highlights" }
  /** Ảnh thương hiệu bên trái, hai đoạn giới thiệu bên phải. */
  | { kind: "feature" }
  /**
   * Gạch ốp tường. Mặc định mọi bộ nằm trên một hàng, mỗi quy cách một cụm có nhãn phía trên.
   * `rows: true`: mỗi quy cách một hàng riêng, ô đầu hàng là ô nhãn quy cách.
   * `filler`: khối đặt ở các cột còn trống bên phải (chỉ khi không dùng `rows`).
   */
  | { kind: "wall"; cols: number; rows?: boolean; filler?: Filler }
  /**
   * Gạch lát nền. `labelCell: true`: ô đầu tiên là ô nhãn quy cách. `filler`: khối lấp các ô trống ở hàng cuối.
   */
  | { kind: "floor"; cols: number; labelCell?: boolean; filler?: Filler };

export interface SinglePageBrand {
  id: string;
  brand: BrandProductPage["brand"];
  /** Tiêu đề ngắn phía trên tên thương hiệu. */
  tagline: string;
  lead: string;
  paragraphs: string[];
  highlights: BrandProductPage["about"]["highlights"];
  /** Ảnh thương hiệu dùng cho khối `feature` và khối lấp `{ kind: "image" }`. */
  image?: PhotoRef;
  wall: WallGroup[];
  floor: { sizes: { id: string; width: number; height: number }[]; tiles: FloorTile[] };
  blocks: PageBlock[];
}

/**
 * Bố cục từng trang, cân theo số mẫu của thương hiệu đó (ghi chú: số bộ ốp tường / số mẫu lát nền).
 * Nhiều mẫu → trang thiên về lưới sản phẩm; ít mẫu → ô lớn, thêm ảnh và phần giới thiệu.
 */
const LAYOUTS: Record<string, PageBlock[]> = {
  // 10 / 11 — trang lưới: hai hàng ốp tường theo quy cách, lát nền hai hàng; ô nhãn mở đầu mỗi hàng.
  feraza: [
    { kind: "wall", cols: 6, rows: true },
    { kind: "floor", cols: 6, labelCell: true },
  ],
  // 2 / 5 — ít mẫu: ô lớn, ảnh bảng vật liệu nằm cạnh hai bộ ốp tường, đủ đoạn giới thiệu và ý nổi bật.
  claza: [
    { kind: "paragraphs" },
    { kind: "wall", cols: 5, filler: { kind: "image" } },
    { kind: "floor", cols: 5 },
    { kind: "highlights" },
  ],
  // 6 / 9
  lexxa: [
    { kind: "paragraphs" },
    { kind: "wall", cols: 6 },
    { kind: "floor", cols: 5, labelCell: true },
  ],
  // 7 / 14 — ốp tường và lát nền thẳng cột trên cùng lưới 7.
  mostile: [
    { kind: "paragraphs" },
    { kind: "wall", cols: 7 },
    { kind: "floor", cols: 7 },
    { kind: "highlights" },
  ],
  // 0 / 8 — chỉ có lát nền: ảnh thương hiệu mở đầu, ô lát nền cỡ lớn nhất.
  lustile: [{ kind: "feature" }, { kind: "floor", cols: 4 }, { kind: "highlights" }],
  // 5 / 11
  cvgroup: [
    { kind: "paragraphs" },
    { kind: "wall", cols: 5 },
    { kind: "floor", cols: 6, labelCell: true },
  ],
  // 6 / 7
  alaska: [
    { kind: "paragraphs" },
    { kind: "wall", cols: 6 },
    { kind: "floor", cols: 5, filler: { kind: "note", highlight: 1 } },
  ],
  // 5 / 7
  nhuphat: [
    { kind: "paragraphs" },
    { kind: "wall", cols: 5 },
    { kind: "floor", cols: 5, filler: { kind: "note", highlight: 1 } },
  ],
};
const DEFAULT_LAYOUT: PageBlock[] = [{ kind: "paragraphs" }, { kind: "wall", cols: 6 }, { kind: "floor", cols: 6 }];

const singlePageBrand = (id: string): SinglePageBrand => {
  const page = brandPageById(id);
  const groups = page.products.groups;

  const wall: WallGroup[] = groups
    .filter((group) => group.width !== group.height)
    .map((group) => {
      const withImage = group.samples.filter((sample) => sample.image);
      const sets: WallSet[] = group.stacked
        ? withImage.map((sample) => ({ images: [sample.image!], codes: sample.codes ?? (sample.code ? [sample.code] : []) }))
        : // Các viên rời cùng bộ (ví dụ viên viền, viên điểm, viên nền) ghép thành một bộ xếp chồng.
          withImage.length
          ? [{ images: withImage.map((sample) => sample.image!), codes: withImage.flatMap((sample) => (sample.code ? [sample.code] : [])) }]
          : [];
      return { id: group.id, width: group.width, height: group.height, sets };
    })
    .filter((group) => group.sets.length > 0);

  const squareGroups = groups.filter((group) => group.width === group.height && group.samples.length > 0);
  const tiles: FloorTile[] = [];
  squareGroups.forEach((group, size) => {
    for (const sample of group.samples) {
      if (!sample.image || !sample.code) continue;
      const existing = tiles.find((tile) => tile.image.src === sample.image!.src);
      if (existing) existing.codes.push({ size, code: sample.code });
      else tiles.push({ image: sample.image, codes: [{ size, code: sample.code }] });
    }
  });

  return {
    id,
    brand: page.brand,
    tagline: page.about.title,
    lead: page.about.lead,
    paragraphs: page.about.paragraphs,
    highlights: page.about.highlights,
    image: page.about.image,
    wall,
    floor: { sizes: squareGroups.map(({ id: groupId, width, height }) => ({ id: groupId, width, height })), tiles },
    blocks: LAYOUTS[id] ?? DEFAULT_LAYOUT,
  };
};

export interface BrandSingleSpread {
  /** Id mục trong trình xem và liên kết sâu (#id). */
  id: string;
  /** Tên mục ở menu bên trái. */
  label: string;
  folio: Folio;
  /** Thương hiệu của [trang trái, trang phải]. */
  pages: [left: SinglePageBrand, right: SinglePageBrand];
}

const nameOf = (id: string) => brands.find((brand) => brand.id === id)?.name ?? id;

export const brandSingleSpreads: BrandSingleSpread[] = singlePageBrandSpreads.map(([left, right], i) => ({
  id: `${left}-${right}`,
  label: `${nameOf(left)} · ${nameOf(right)}`,
  folio: singlePageFolio(i),
  pages: [singlePageBrand(left), singlePageBrand(right)],
}));
