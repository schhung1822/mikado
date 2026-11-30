import { brandIndex, brands } from "./brands";

/**
 * MỤC LỤC & SỐ TRANG — nguồn duy nhất cho số trang của các trang đôi nội dung.
 *
 * Bìa đầu là trang 1 (không đánh số), trang đôi mục lục & liên hệ là 02–03, các trang đôi nội dung bắt đầu từ 04.
 * Mỗi trang đôi chiếm 2 số trang liên tiếp. Thêm/đổi thứ tự thì sửa `productOrder`: số trang của trang sản phẩm
 * và mục lục tự tính lại.
 */
export type Folio = readonly [left: string, right: string];

export const CONTENTS_FOLIO: Folio = ["02", "03"];
/** Số trang in của trang đôi nội dung đầu tiên (giới thiệu công ty). */
export const CONTENT_START = 4;

const pad = (n: number) => String(n).padStart(2, "0");
/** Số trang của trang đôi nội dung thứ `index` (0 = giới thiệu công ty). */
export const spreadFolio = (index: number): Folio => [pad(CONTENT_START + index * 2), pad(CONTENT_START + index * 2 + 1)];

/**
 * Thứ tự các trang đôi nội dung: 0 = giới thiệu công ty & các nhãn hiệu, 1–3 = ba chủ đề
 * năng lực, 4 = thông tin kỹ thuật gạch men, tiếp theo là các thương hiệu có trang đôi riêng (`productOrder`),
 * rồi các thương hiệu mỗi thương hiệu một trang đơn (`singlePageBrandSpreads`), cuối cùng là đối tác & dự án và lời cảm ơn.
 */
export const companyFolio = spreadFolio(0);
export const factoryFolio = spreadFolio(1);
export const marketsFolio = spreadFolio(2);
export const qualityFolio = spreadFolio(3);
export const overviewFolio = spreadFolio(4);

/**
 * THƯƠNG HIỆU MỘT TRANG — mỗi thương hiệu ở đây chiếm MỘT TRANG ĐƠN; mỗi phần tử là một trang đôi
 * [thương hiệu trang trái, thương hiệu trang phải]. Đổi chỗ id để đổi vị trí; đưa một thương hiệu ra khỏi đây thì
 * nó tự có lại trang đôi riêng. Bố cục trang của từng thương hiệu chỉnh ở lib/catalogue/brand-single-pages.ts.
 */
export const singlePageBrandSpreads: [left: string, right: string][] = [
  ["feraza", "claza"],
  ["lexxa", "mostile"],
  ["lustile", "cvgroup"],
  ["alaska", "nhuphat"],
];
const singlePageBrandIds = singlePageBrandSpreads.flat();

/** Thương hiệu có trang đôi riêng, theo `BRAND_ORDER` (brands.ts): mọi thương hiệu không nằm trong nhóm một trang. */
export const productOrder: string[] = brandIndex.map((b) => b.id).filter((id) => !singlePageBrandIds.includes(id));

/** Số trang của trang đôi thương hiệu-một-trang thứ `index` (ngay sau các trang đôi thương hiệu riêng). */
export const singlePageFolio = (index: number): Folio => spreadFolio(5 + productOrder.length + index);

/** Số trang của trang đôi chứa thương hiệu: trang đôi riêng, hoặc trang đôi có trang đơn của thương hiệu đó. */
export const productFolio = (brandId: string): Folio => {
  const i = productOrder.indexOf(brandId);
  if (i >= 0) return spreadFolio(5 + i);
  const g = singlePageBrandSpreads.findIndex((spread) => spread.includes(brandId));
  if (g < 0) throw new Error(`Thương hiệu "${brandId}" chưa có trong productOrder / singlePageBrandSpreads (contents.ts)`);
  return singlePageFolio(g);
};

/** Tổng số trang đôi dành cho thương hiệu (trang đôi riêng + trang đôi ghép hai thương hiệu một trang). */
const brandSpreadCount = productOrder.length + singlePageBrandSpreads.length;

/** Trang đôi "Đối tác & dự án": sau trang thương hiệu cuối cùng, ngay trước lời cảm ơn. */
export const partnershipsFolio = spreadFolio(5 + brandSpreadCount);

/** Trang đôi "Lời cảm ơn": ngay sau đối tác & dự án, trước bìa cuối. */
export const thanksFolio = spreadFolio(6 + brandSpreadCount);

export const folioText = (folio: Folio | string) => (typeof folio === "string" ? folio : `${folio[0]}–${folio[1]}`);

const nameOf = (id: string) => brands.find((b) => b.id === id)?.name ?? id;

export interface TocSection {
  title: string;
  items: { label: string; folio: Folio | string }[];
}

/** Các mục của mục lục — gồm bốn trang năng lực bổ sung cùng các trang thương hiệu, sản phẩm và lời cảm ơn. */
export const tocSections: TocSection[] = [
  {
    title: "Giới thiệu & năng lực",
    items: [
      { label: "Giới thiệu công ty và các nhãn hiệu", folio: companyFolio },
      { label: "Hệ thống nhà máy MIKADO-MT", folio: factoryFolio },
      { label: "Thị trường trong và ngoài nước", folio: marketsFolio },
      { label: "Chứng chỉ và chất lượng", folio: qualityFolio },
    ],
  },
  { title: "Sản phẩm gạch men", items: [{ label: "Thông tin kỹ thuật và các dòng sản phẩm", folio: overviewFolio }] },
  {
    title: "Sản phẩm theo thương hiệu",
    items: [
      ...productOrder.map((id) => ({ label: nameOf(id), folio: productFolio(id) })),
      // Thương hiệu một trang: mỗi thương hiệu một dòng, ghi đúng số trang đơn của nó.
      ...singlePageBrandSpreads.flatMap((spread, i) => spread.map((id, side) => ({ label: nameOf(id), folio: singlePageFolio(i)[side] }))),
    ],
  },
  {
    title: "Hợp tác & kết nối",
    items: [
      { label: "Đối tác và dự án", folio: partnershipsFolio },
      { label: "Lời cảm ơn", folio: thanksFolio },
    ],
  },
];

/** Tổng số trang đôi nội dung và khoảng trang bao phủ. */
export const tocSummary = (() => {
  const spreads = 5 + brandSpreadCount + 2; // giới thiệu + 3 năng lực + tổng hợp + thương hiệu (trang đôi riêng + một trang) + đối tác + lời cảm ơn
  return { spreads, from: spreadFolio(0)[0], to: spreadFolio(spreads - 1)[1] };
})();
