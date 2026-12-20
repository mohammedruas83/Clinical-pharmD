import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DiseaseTopic, DrugMonograph, PharmacologyModuleTopic } from '../types';
import { DetailedChapterData } from '../data/detailedNotesA';
import { ChapterExtras, toPointByPoint } from '../data/chapterExtras';
import { ChapterSupplement } from '../data/chapterExtrasMeta';
import { MoaFlowStep, PathoStage } from '../components/ClinicalFlowcharts';
import { PharmaDetailedChapter } from '../data/pharmaDetailed';
import { PharmaUnit } from '../data/pharmaUnitTypes';

// Editorial Textbook Edition Palette (Midnight Navy + Clinical Teal + Brushed Gold)
const NAVY: [number, number, number] = [9, 25, 48];
const NAVY_MID: [number, number, number] = [19, 46, 80];
const NAVY_SOFT: [number, number, number] = [244, 247, 251];
const TEAL: [number, number, number] = [15, 118, 110];
const TEAL_DARK: [number, number, number] = [17, 94, 89];
const TEAL_BG: [number, number, number] = [240, 253, 250];
const TEAL_BORDER: [number, number, number] = [153, 246, 228];
const GOLD: [number, number, number] = [196, 154, 48];
const GOLD_LIGHT: [number, number, number] = [254, 249, 231];
const AMBER_BG: [number, number, number] = [255, 251, 235];
const AMBER_BORDER: [number, number, number] = [245, 198, 72];
const AMBER_TEXT: [number, number, number] = [146, 64, 14];
const ROSE_BG: [number, number, number] = [255, 241, 242];
const ROSE_BORDER: [number, number, number] = [253, 164, 175];
const ROSE_TEXT: [number, number, number] = [159, 18, 57];
const EMERALD_BG: [number, number, number] = [236, 253, 245];
const EMERALD_BORDER: [number, number, number] = [110, 231, 183];
const EMERALD_TEXT: [number, number, number] = [6, 95, 70];
const INDIGO_BG: [number, number, number] = [238, 242, 255];
const INDIGO_BORDER: [number, number, number] = [199, 210, 254];
const INDIGO_TEXT: [number, number, number] = [49, 46, 129];
const SLATE_TEXT: [number, number, number] = [41, 53, 72];
const MUTED: [number, number, number] = [100, 116, 139];
const BORDER: [number, number, number] = [203, 213, 225];
const WHITE: [number, number, number] = [255, 255, 255];

const PAGE_W = 210; // A4 width (mm)
const PAGE_H = 297; // A4 height (mm)
const MARGIN = 13;
const CONTENT_W = PAGE_W - MARGIN * 2;
const MAX_Y = PAGE_H - 18;

/**
 * Normalizes non-WinAnsi Unicode symbols to crisp, unambiguous readable characters
 * so jsPDF Helvetica never renders garbled glyphs.
 */
function pdfSafe(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u2192|\u2794|\u27A1/g, ' -> ')
    .replace(/\u2190/g, ' <- ')
    .replace(/\u2194/g, ' <-> ')
    .replace(/\u2191/g, 'up ')
    .replace(/\u2193/g, 'down ')
    .replace(/\u03B1/g, 'alpha')
    .replace(/\u03B2/g, 'beta')
    .replace(/\u03B3/g, 'gamma')
    .replace(/\u03B4/g, 'delta')
    .replace(/\u03BA/g, 'kappa')
    .replace(/\u03BC/g, 'u')
    .replace(/\u2248/g, '~')
    .replace(/\u2260/g, '!=')
    .replace(/\u00D7/g, 'x')
    .replace(/\u2080/g, '0')
    .replace(/\u2081/g, '1')
    .replace(/\u2082/g, '2')
    .replace(/\u2083/g, '3')
    .replace(/\u2084/g, '4')
    .replace(/\u207A/g, '+')
    .replace(/\u207B/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2013|\u2014/g, '-')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function slugFile(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'clinical-pharmd-notes'
  );
}

function lastTableY(doc: jsPDF, fallback: number): number {
  const anyDoc = doc as unknown as { lastAutoTable?: { finalY?: number } };
  return anyDoc.lastAutoTable?.finalY ?? fallback;
}

class PdfCursor {
  doc: jsPDF;
  y: number;
  title: string;
  category: string;

  constructor(doc: jsPDF, title: string, category: string) {
    this.doc = doc;
    this.title = pdfSafe(title);
    this.category = pdfSafe(category);
    this.y = MARGIN;
  }

  ensure(heightNeeded: number) {
    if (this.y + heightNeeded > MAX_Y) {
      this.doc.addPage();
      this.y = 20;
    }
  }

  /**
   * Publication-grade Midnight Navy + Teal + Brushed Gold Chapter Cover Banner
   */
  drawCoverBanner(kicker: string, title: string, subtitle: string, meta: string) {
    const d = this.doc;
    const bannerH = 52;

    // Main navy header canvas
    d.setFillColor(...NAVY);
    d.rect(0, 0, PAGE_W, bannerH, 'F');

    // Subtle secondary angled tone block on right side for depth
    d.setFillColor(...NAVY_MID);
    d.triangle(PAGE_W - 72, 0, PAGE_W, 0, PAGE_W, bannerH, 'F');

    // Subtle decorative clinical Rx emblem ring on right
    d.setDrawColor(28, 128, 120);
    d.setLineWidth(0.6);
    d.circle(PAGE_W - 26, 26, 15, 'S');
    d.setDrawColor(...GOLD);
    d.setLineWidth(0.35);
    d.circle(PAGE_W - 26, 26, 12.2, 'S');
    d.setTextColor(212, 244, 240);
    d.setFont('helvetica', 'bold');
    d.setFontSize(13.5);
    d.text('Rx', PAGE_W - 26, 28.5, { align: 'center' });
    d.setFontSize(5.5);
    d.setTextColor(...GOLD);
    d.text('PHARM.D', PAGE_W - 26, 33, { align: 'center' });

    // Left vertical brushed-gold accent bar
    d.setFillColor(...GOLD);
    d.rect(0, 0, 3.2, bannerH, 'F');

    // Bottom clinical teal rule
    d.setFillColor(...TEAL);
    d.rect(0, bannerH, PAGE_W, 2.2, 'F');

    const textW = CONTENT_W - 44;

    // Brand label
    d.setTextColor(...GOLD);
    d.setFont('helvetica', 'bold');
    d.setFontSize(7.6);
    d.text('CLINICAL PharmD  |  TEXTBOOK STUDY EDITION', MARGIN, 11);

    // Kicker pill-like label
    d.setTextColor(153, 246, 228);
    d.setFont('helvetica', 'bold');
    d.setFontSize(7.8);
    d.text(pdfSafe(kicker), MARGIN, 18);

    // Title
    d.setTextColor(...WHITE);
    d.setFont('helvetica', 'bold');
    d.setFontSize(19.5);
    const titleLines = d.splitTextToSize(pdfSafe(title), textW);
    d.text(titleLines.slice(0, 2), MARGIN, 27);

    // Subtitle
    d.setTextColor(220, 232, 242);
    d.setFont('helvetica', 'normal');
    d.setFontSize(8.2);
    const subLines = d.splitTextToSize(pdfSafe(subtitle), textW);
    d.text(subLines.slice(0, 2), MARGIN, titleLines.length > 1 ? 39 : 34.5);

    // Bottom metadata line
    d.setTextColor(168, 190, 210);
    d.setFont('helvetica', 'normal');
    d.setFontSize(7.1);
    d.text(pdfSafe(meta), MARGIN, 47);

    this.y = bannerH + 7;
  }

  /**
   * Compact 4-column chapter reading guide strip right below the cover banner
   */
  drawChapterIndex(items: { range: string; label: string }[]) {
    const d = this.doc;
    const gap = 2.5;
    const w = (CONTENT_W - gap * (items.length - 1)) / items.length;
    const h = 11.5;
    this.ensure(h + 4);

    items.forEach((it, idx) => {
      const x = MARGIN + idx * (w + gap);
      d.setFillColor(...GOLD_LIGHT);
      d.setDrawColor(...AMBER_BORDER);
      d.setLineWidth(0.25);
      d.roundedRect(x, this.y, w, h, 1.4, 1.4, 'FD');

      d.setTextColor(...NAVY);
      d.setFont('helvetica', 'bold');
      d.setFontSize(6.8);
      d.text(pdfSafe(it.range), x + 2.8, this.y + 4.5);

      d.setTextColor(...SLATE_TEXT);
      d.setFont('helvetica', 'normal');
      d.setFontSize(6.5);
      const lbl = d.splitTextToSize(pdfSafe(it.label), w - 5);
      d.text(lbl[0] || '', x + 2.8, this.y + 8.7);
    });
    this.y += h + 5;
  }

  /**
   * 2x2 High-Yield Snapshot Cards
   */
  drawSnapshotGrid(cards: { label: string; value: string; accent: [number, number, number] }[]) {
    const d = this.doc;
    const gap = 3;
    const colW = (CONTENT_W - gap) / 2;
    const rowH = 20;
    this.ensure(rowH * 2 + gap + 6);

    cards.slice(0, 4).forEach((card, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = MARGIN + col * (colW + gap);
      const y = this.y + row * (rowH + gap);

      d.setFillColor(...WHITE);
      d.setDrawColor(...BORDER);
      d.setLineWidth(0.28);
      d.roundedRect(x, y, colW, rowH, 1.8, 1.8, 'FD');

      // Thin left accent stripe
      d.setFillColor(...card.accent);
      d.roundedRect(x, y, 1.8, rowH, 0.8, 0.8, 'F');

      d.setTextColor(...card.accent);
      d.setFont('helvetica', 'bold');
      d.setFontSize(6.9);
      d.text(pdfSafe(card.label.toUpperCase()), x + 4.5, y + 4.8);

      d.setTextColor(...SLATE_TEXT);
      d.setFont('helvetica', 'normal');
      d.setFontSize(7.4);
      const lines = d.splitTextToSize(pdfSafe(card.value), colW - 8);
      d.text(lines.slice(0, 3), x + 4.5, y + 9.2);
    });
    this.y += rowH * 2 + gap + 6;
  }

  /**
   * Styled numbered section heading with crisp badge and baseline rule
   */
  sectionHeading(
    label: string,
    num?: string,
    badgeColor: [number, number, number] = TEAL
  ) {
    this.ensure(14);
    const d = this.doc;

    let x = MARGIN;
    if (num) {
      d.setFillColor(...badgeColor);
      d.roundedRect(MARGIN, this.y - 0.5, 10, 6.2, 1.2, 1.2, 'F');
      d.setTextColor(...WHITE);
      d.setFont('helvetica', 'bold');
      d.setFontSize(7.6);
      d.text(num, MARGIN + 5, this.y + 3.8, { align: 'center' });
      x = MARGIN + 12.8;
    }

    d.setTextColor(...NAVY);
    d.setFont('helvetica', 'bold');
    d.setFontSize(11.2);
    d.text(pdfSafe(label), x, this.y + 4.3);

    d.setDrawColor(...badgeColor);
    d.setLineWidth(0.55);
    d.line(MARGIN, this.y + 7.2, PAGE_W - MARGIN, this.y + 7.2);
    this.y += 11;
  }

  /**
   * Crisp bulleted textbook points with subtle spacing
   */
  bulletList(
    points: string[],
    color: [number, number, number] = SLATE_TEXT,
    fontSize = 8.4,
    dotColor: [number, number, number] = TEAL
  ) {
    const d = this.doc;
    d.setFont('helvetica', 'normal');
    d.setFontSize(fontSize);
    d.setTextColor(...color);
    const lineH = fontSize * 0.49;

    for (const rawPt of points) {
      const pt = pdfSafe(rawPt);
      if (!pt) continue;
      const lines = d.splitTextToSize(pt, CONTENT_W - 6);
      const blockH = lines.length * lineH + 1.8;
      this.ensure(blockH);
      d.setFillColor(...dotColor);
      d.circle(MARGIN + 1.6, this.y - 1.1, 0.72, 'F');
      d.text(lines, MARGIN + 4.6, this.y);
      this.y += blockH;
    }
    this.y += 2.5;
  }

  /**
   * Styled two-column bullet card (ideal for dense Etiology & Risk Factors!)
   */
  twoColumnCard(
    heading: string,
    items: string[],
    bg: [number, number, number],
    border: [number, number, number],
    accent: [number, number, number]
  ) {
    if (!items.length) return;
    if (items.length < 4) {
      this.calloutBox(heading, items, bg, border, accent, SLATE_TEXT, accent);
      return;
    }
    const d = this.doc;
    const mid = Math.ceil(items.length / 2);
    const leftItems = items.slice(0, mid);
    const rightItems = items.slice(mid);
    const gap = 4;
    const colW = (CONTENT_W - 8 - gap) / 2;

    d.setFont('helvetica', 'normal');
    d.setFontSize(7.8);
    const lineH = 3.7;
    const wrapCol = (arr: string[]) =>
      arr.map((it) => d.splitTextToSize(`• ${pdfSafe(it)}`, colW - 1));
    const leftW = wrapCol(leftItems);
    const rightW = wrapCol(rightItems);

    const calcH = (arr: string[][]) =>
      arr.reduce((sum, w) => sum + w.length * lineH + 1.2, 0);
    const bodyH = Math.max(calcH(leftW), calcH(rightW));
    const boxH = 10 + bodyH + 3;

    if (this.y + boxH <= MAX_Y) {
      d.setFillColor(...bg);
      d.setDrawColor(...border);
      d.setLineWidth(0.32);
      d.roundedRect(MARGIN, this.y, CONTENT_W, boxH, 2, 2, 'FD');

      d.setFillColor(...accent);
      d.roundedRect(MARGIN, this.y, 1.8, boxH, 0.8, 0.8, 'F');

      d.setTextColor(...accent);
      d.setFont('helvetica', 'bold');
      d.setFontSize(8.2);
      d.text(pdfSafe(heading.toUpperCase()), MARGIN + 4.8, this.y + 5.6);

      d.setTextColor(...SLATE_TEXT);
      d.setFont('helvetica', 'normal');
      d.setFontSize(7.8);

      let ly = this.y + 10.2;
      for (const w of leftW) {
        d.text(w, MARGIN + 4.8, ly);
        ly += w.length * lineH + 1.2;
      }

      let ry = this.y + 10.2;
      const rx = MARGIN + 4.8 + colW + gap;
      for (const w of rightW) {
        d.text(w, rx, ry);
        ry += w.length * lineH + 1.2;
      }

      this.y += boxH + 4.5;
      return;
    }

    this.calloutBox(heading, items, bg, border, accent, SLATE_TEXT, accent);
  }

  /**
   * Accent-rail editorial callout card for high-yield textbook sections
   */
  calloutBox(
    heading: string,
    items: string[],
    bg: [number, number, number],
    border: [number, number, number],
    headColor: [number, number, number],
    textColor: [number, number, number],
    accentRail?: [number, number, number]
  ) {
    if (!items.length) return;
    const d = this.doc;
    d.setFontSize(8.1);
    const wrapped = items.map((i) => d.splitTextToSize(`• ${pdfSafe(i)}`, CONTENT_W - 11));
    const lineH = 3.95;
    const bodyLines = wrapped.reduce((acc, w) => acc + w.length, 0);
    const boxH = 9.5 + bodyLines * lineH + items.length * 1.1 + 3.5;

    if (this.y + Math.min(boxH, 52) > MAX_Y) {
      d.addPage();
      this.y = 20;
    }

    if (this.y + boxH <= MAX_Y) {
      d.setFillColor(...bg);
      d.setDrawColor(...border);
      d.setLineWidth(0.32);
      d.roundedRect(MARGIN, this.y, CONTENT_W, boxH, 2, 2, 'FD');

      if (accentRail) {
        d.setFillColor(...accentRail);
        d.roundedRect(MARGIN, this.y, 1.9, boxH, 0.8, 0.8, 'F');
      }

      d.setTextColor(...headColor);
      d.setFont('helvetica', 'bold');
      d.setFontSize(8.4);
      d.text(pdfSafe(heading), MARGIN + 5, this.y + 5.6);

      d.setTextColor(...textColor);
      d.setFont('helvetica', 'normal');
      d.setFontSize(8.05);
      let cy = this.y + 10.6;
      for (const w of wrapped) {
        d.text(w, MARGIN + 5, cy);
        cy += w.length * lineH + 1.1;
      }
      this.y += boxH + 4.5;
      return;
    }

    // Fallback pagination for very tall boxes
    this.ensure(12);
    d.setTextColor(...headColor);
    d.setFont('helvetica', 'bold');
    d.setFontSize(9);
    d.text(pdfSafe(heading), MARGIN, this.y);
    this.y += 5;
    this.bulletList(items, textColor, 8.1, headColor);
  }

  /**
   * Visual stepped Pathophysiology Flowchart with color-coded Drug-Action Arrows
   */
  drawPathoFlow(title: string, stages: PathoStage[], num?: string) {
    if (!stages.length) return;
    this.sectionHeading(title, num, TEAL);
    const d = this.doc;

    stages.forEach((st, idx) => {
      const detailLines = d.splitTextToSize(pdfSafe(st.detail), CONTENT_W - 18);
      const targetLines = st.drugTarget
        ? d.splitTextToSize(`DRUG ACTION  ->  ${pdfSafe(st.drugTarget)}`, CONTENT_W - 22)
        : [];
      const h =
        10.5 +
        detailLines.length * 3.85 +
        (targetLines.length ? targetLines.length * 3.6 + 5 : 0) +
        3;

      this.ensure(h + 7);

      const isActivator =
        st.drugTarget && /activat|agonis|replace|stimulat|supplem|replet/i.test(st.drugTarget);

      // Card shell
      d.setFillColor(...WHITE);
      d.setDrawColor(...TEAL_BORDER);
      d.setLineWidth(0.35);
      d.roundedRect(MARGIN, this.y, CONTENT_W, h, 2, 2, 'FD');

      // Stage pill on left
      d.setFillColor(...NAVY);
      d.roundedRect(MARGIN + 3, this.y + 3, 18, 5.2, 1, 1, 'F');
      d.setTextColor(...GOLD);
      d.setFont('helvetica', 'bold');
      d.setFontSize(6.5);
      d.text(pdfSafe(st.stage.toUpperCase()), MARGIN + 12, this.y + 6.6, { align: 'center' });

      // Stage title
      d.setTextColor(...NAVY);
      d.setFont('helvetica', 'bold');
      d.setFontSize(8.6);
      d.text(pdfSafe(st.title), MARGIN + 23.5, this.y + 6.8);

      // Detail text
      d.setTextColor(...SLATE_TEXT);
      d.setFont('helvetica', 'normal');
      d.setFontSize(7.9);
      d.text(detailLines, MARGIN + 4, this.y + 11.4);

      // Drug target intervention badge
      if (targetLines.length) {
        const ty = this.y + 12 + detailLines.length * 3.85;
        const th = targetLines.length * 3.6 + 3.6;
        d.setFillColor(...(isActivator ? EMERALD_BG : ROSE_BG));
        d.setDrawColor(...(isActivator ? EMERALD_BORDER : ROSE_BORDER));
        d.setLineWidth(0.25);
        d.roundedRect(MARGIN + 4, ty, CONTENT_W - 8, th, 1.2, 1.2, 'FD');
        d.setTextColor(...(isActivator ? EMERALD_TEXT : ROSE_TEXT));
        d.setFont('helvetica', 'bold');
        d.setFontSize(7.2);
        d.text(targetLines, MARGIN + 7, ty + 4);
      }

      this.y += h;
      if (idx < stages.length - 1) {
        const cx = PAGE_W / 2;
        d.setDrawColor(...TEAL);
        d.setLineWidth(0.65);
        d.line(cx, this.y + 0.4, cx, this.y + 5.2);
        d.setFillColor(...TEAL);
        d.triangle(cx - 2, this.y + 3.6, cx + 2, this.y + 3.6, cx, this.y + 5.6, 'F');
        this.y += 6.2;
      } else {
        this.y += 4.5;
      }
    });
  }

  /**
   * Visual Treatment Algorithm Stepper (connected step cards instead of plain bullets)
   */
  drawAlgorithmStepper(steps: string[], num = '21') {
    if (!steps.length) return;
    this.sectionHeading('Stepwise Clinical Treatment Algorithm', num, NAVY);
    const d = this.doc;

    steps.forEach((rawStep, idx) => {
      const lines = d.splitTextToSize(pdfSafe(rawStep), CONTENT_W - 24);
      const h = Math.max(10.5, lines.length * 3.85 + 6);
      this.ensure(h + 6);

      d.setFillColor(...(idx === 0 ? TEAL_BG : NAVY_SOFT));
      d.setDrawColor(...(idx === 0 ? TEAL_BORDER : BORDER));
      d.setLineWidth(0.3);
      d.roundedRect(MARGIN, this.y, CONTENT_W, h, 1.8, 1.8, 'FD');

      // Number circle badge
      d.setFillColor(...(idx === 0 ? TEAL : NAVY));
      d.roundedRect(MARGIN + 3, this.y + h / 2 - 3.2, 13, 6.4, 1.2, 1.2, 'F');
      d.setTextColor(...WHITE);
      d.setFont('helvetica', 'bold');
      d.setFontSize(6.9);
      d.text(`STEP ${idx + 1}`, MARGIN + 9.5, this.y + h / 2 + 1.1, { align: 'center' });

      d.setTextColor(...NAVY);
      d.setFont('helvetica', idx === 0 ? 'bold' : 'normal');
      d.setFontSize(8);
      d.text(lines, MARGIN + 19, this.y + 5.8);

      this.y += h;
      if (idx < steps.length - 1) {
        const cx = MARGIN + 9.5;
        d.setDrawColor(...TEAL);
        d.setLineWidth(0.5);
        d.line(cx, this.y + 0.3, cx, this.y + 3.8);
        d.setFillColor(...TEAL);
        d.triangle(cx - 1.4, this.y + 2.5, cx + 1.4, this.y + 2.5, cx, this.y + 4, 'F');
        this.y += 4.3;
      } else {
        this.y += 4.5;
      }
    });
  }

  /**
   * 3-Column Special Populations Card (Pregnancy / Elderly / Pediatrics)
   */
  drawSpecialPopulations(sp: { pregnancy: string; elderly: string; pediatrics: string }) {
    const d = this.doc;
    const gap = 3;
    const colW = (CONTENT_W - gap * 2) / 3;
    const cols = [
      { label: 'PREGNANCY & LACTATION', body: sp.pregnancy, accent: ROSE_TEXT, bg: ROSE_BG, border: ROSE_BORDER },
      { label: 'ELDERLY / GERIATRICS', body: sp.elderly, accent: AMBER_TEXT, bg: AMBER_BG, border: AMBER_BORDER },
      { label: 'PEDIATRICS', body: sp.pediatrics, accent: TEAL_DARK, bg: TEAL_BG, border: TEAL_BORDER },
    ];

    d.setFont('helvetica', 'normal');
    d.setFontSize(7.4);
    const wrapped = cols.map((col) => d.splitTextToSize(pdfSafe(col.body), colW - 6));
    const maxLines = Math.max(...wrapped.map((w) => w.length), 2);
    const boxH = 10 + maxLines * 3.55 + 3;

    this.ensure(boxH + 4);
    cols.forEach((col, i) => {
      const x = MARGIN + i * (colW + gap);
      d.setFillColor(...col.bg);
      d.setDrawColor(...col.border);
      d.setLineWidth(0.28);
      d.roundedRect(x, this.y, colW, boxH, 1.8, 1.8, 'FD');

      d.setTextColor(...col.accent);
      d.setFont('helvetica', 'bold');
      d.setFontSize(6.4);
      d.text(col.label, x + 3, this.y + 4.8);

      d.setTextColor(...SLATE_TEXT);
      d.setFont('helvetica', 'normal');
      d.setFontSize(7.35);
      d.text(wrapped[i], x + 3, this.y + 9.2);
    });
    this.y += boxH + 5;
  }

  drawMoaFlow(title: string, items: MoaFlowStep[], num?: string) {
    if (!items.length) return;
    this.sectionHeading(title, num, TEAL_DARK);
    autoTable(this.doc, {
      startY: this.y,
      margin: { left: MARGIN, right: MARGIN, top: 18, bottom: 16 },
      head: [['Drug Class', 'Receptor / Target', 'Molecular Pathway', 'Clinical Effect']],
      body: items.map((m) => [
        pdfSafe(m.drugClass),
        pdfSafe(m.target),
        pdfSafe(m.pathway),
        pdfSafe(m.effect),
      ]),
      styles: {
        font: 'helvetica',
        fontSize: 7.4,
        cellPadding: 2.7,
        textColor: SLATE_TEXT,
        lineColor: BORDER,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      headStyles: {
        fillColor: TEAL_DARK,
        textColor: WHITE,
        fontStyle: 'bold',
        fontSize: 7.6,
      },
      alternateRowStyles: { fillColor: TEAL_BG },
      columnStyles: {
        0: { fontStyle: 'bold', textColor: NAVY, cellWidth: 36 },
        1: { cellWidth: 36 },
        2: { cellWidth: 64 },
        3: { cellWidth: 48 },
      },
    });
    this.y = lastTableY(this.doc, this.y) + 6;
  }

  /**
   * Attractive end-of-chapter completion & study checklist box (ZERO YouTube/video links)
   */
  drawEndSignOff(title: string, checklist: string[]) {
    this.calloutBox(
      `Chapter Completion Checklist  —  ${title}`,
      checklist,
      GOLD_LIGHT,
      AMBER_BORDER,
      NAVY,
      SLATE_TEXT,
      GOLD
    );
  }

  finalizeFooters() {
    const d = this.doc;
    const total = d.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      d.setPage(i);
      if (i > 1) {
        d.setFillColor(...NAVY);
        d.rect(0, 0, PAGE_W, 1.5, 'F');
        d.setFillColor(...TEAL);
        d.rect(0, 1.5, PAGE_W, 0.7, 'F');

        d.setFont('helvetica', 'bold');
        d.setFontSize(7.2);
        d.setTextColor(...NAVY);
        d.text(`CLINICAL PharmD`, MARGIN, 8.8);

        d.setFont('helvetica', 'normal');
        d.setTextColor(...MUTED);
        d.text(`${this.category}  |  ${this.title}`, MARGIN + 26, 8.8);

        d.setDrawColor(...BORDER);
        d.setLineWidth(0.25);
        d.line(MARGIN, 11.4, PAGE_W - MARGIN, 11.4);
      }

      d.setDrawColor(...BORDER);
      d.setLineWidth(0.25);
      d.line(MARGIN, PAGE_H - 12, PAGE_W - MARGIN, PAGE_H - 12);

      d.setFont('helvetica', 'normal');
      d.setFontSize(7);
      d.setTextColor(...MUTED);
      d.text(
        'Clinical PharmD Textbook Edition — Educational reference only. Verify exact dosing with official guidelines before clinical use.',
        MARGIN,
        PAGE_H - 7.5
      );

      d.setFont('helvetica', 'bold');
      d.setTextColor(...TEAL_DARK);
      d.text(`Page ${i} of ${total}`, PAGE_W - MARGIN, PAGE_H - 7.5, { align: 'right' });
    }
  }
}

export function downloadDiseaseChapterPdf(
  disease: DiseaseTopic,
  detailed: DetailedChapterData,
  extras: ChapterExtras,
  supplement: ChapterSupplement
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const c = new PdfCursor(doc, disease.title, disease.category);

  const sourceLine =
    disease.sourceType === 'textbook'
      ? 'Textbook-depth reference summary'
      : disease.sourceType === 'guideline'
      ? 'Updated clinical practice guideline summary'
      : 'Textbook-depth notes + current guidelines';

  c.drawCoverBanner(
    `PHARMACOTHERAPEUTICS  |  ${disease.category.toUpperCase()}`,
    disease.title,
    disease.summary,
    `24-Section Complete Edition  |  ${disease.readTime} read  |  ${sourceLine}`
  );

  // Quick-Scan Chapter Index Strip
  c.drawChapterIndex([
    { range: '01 - 04', label: 'Def, Etiology, Patho & Signs' },
    { range: '05 - 11', label: 'Diagnosis, Goals & Therapy' },
    { range: '12 - 15', label: 'Doses, MOA & ADR Tables' },
    { range: '16 - 24', label: 'Safety, Case & Pearls' },
  ]);

  // High-Yield 2x2 Snapshot Strip
  c.drawSnapshotGrid([
    { label: 'Primary Etiology', value: detailed.etiologyBullets[0] || disease.etiologyAndRiskFactors, accent: TEAL },
    { label: 'Classic Signs', value: detailed.signsSymptoms.classic[0] || disease.clinicalManifestations, accent: NAVY },
    { label: 'Critical Red Flag', value: detailed.signsSymptoms.severeOrRedFlags[0] || 'Monitor acutely', accent: ROSE_TEXT },
    { label: 'Diagnostic Threshold', value: detailed.diagnosticThresholds[0] || disease.diagnosisAndCriteria, accent: GOLD },
  ]);

  // 01 Definition
  c.sectionHeading('Definition', '01', NAVY);
  c.calloutBox(
    'Core Clinical Definition',
    toPointByPoint(disease.definition),
    NAVY_SOFT,
    BORDER,
    NAVY,
    SLATE_TEXT,
    NAVY
  );

  // 02 Etiology and Risk Factors (2-column styled card!)
  c.sectionHeading('Etiology and Risk Factors', '02', TEAL);
  const etiologyPts = detailed.etiologyBullets.length
    ? detailed.etiologyBullets
    : toPointByPoint(disease.etiologyAndRiskFactors);
  c.twoColumnCard('Causes, Triggers & Risk Factors', etiologyPts, TEAL_BG, TEAL_BORDER, TEAL);

  // 03 Pathophysiology Flowchart with Drug-Action Arrows
  c.drawPathoFlow('Pathophysiology Flowchart (With Drug-Action Arrows)', detailed.pathoStages, '03');
  c.calloutBox(
    'Detailed Pathophysiological Mechanism Notes',
    toPointByPoint(disease.pathophysiology),
    NAVY_SOFT,
    BORDER,
    NAVY,
    SLATE_TEXT,
    TEAL
  );

  // 04 Clinical Manifestations (Signs & Symptoms)
  c.sectionHeading('Clinical Manifestations (Signs & Symptoms)', '04', TEAL);
  c.calloutBox(
    'Classic Presentation & History Findings',
    detailed.signsSymptoms.classic,
    TEAL_BG,
    TEAL_BORDER,
    TEAL_DARK,
    SLATE_TEXT,
    TEAL
  );
  c.calloutBox(
    'Severe Manifestations & Red Flags — Escalate Urgently',
    detailed.signsSymptoms.severeOrRedFlags,
    ROSE_BG,
    ROSE_BORDER,
    ROSE_TEXT,
    ROSE_TEXT,
    ROSE_TEXT
  );

  // 05 Diagnosis and Diagnostic Criteria
  c.sectionHeading('Diagnosis and Diagnostic Criteria', '05', NAVY);
  c.calloutBox(
    'Key Diagnostic Thresholds & Criteria',
    [...detailed.diagnosticThresholds, ...toPointByPoint(disease.diagnosisAndCriteria)],
    INDIGO_BG,
    INDIGO_BORDER,
    INDIGO_TEXT,
    SLATE_TEXT,
    INDIGO_TEXT
  );

  // 06 Laboratory Investigations
  c.sectionHeading('Relevant Laboratory Investigations', '06', TEAL);
  c.bulletList(toPointByPoint(disease.laboratoryInvestigations), SLATE_TEXT, 8.3, TEAL);

  // 07 Treatment Goals
  c.sectionHeading('Treatment Goals', '07', EMERALD_TEXT);
  c.calloutBox(
    'Short-Term & Long-Term Therapeutic Targets',
    toPointByPoint(disease.treatmentGoals),
    EMERALD_BG,
    EMERALD_BORDER,
    EMERALD_TEXT,
    SLATE_TEXT,
    EMERALD_TEXT
  );

  // 08 Non-Pharmacological Management
  c.sectionHeading('Non-Pharmacological Management', '08', TEAL);
  c.bulletList(toPointByPoint(disease.nonPharmacologicalManagement), SLATE_TEXT, 8.3, TEAL);

  // 09 Pharmacological Treatment Overview
  c.sectionHeading('Pharmacological Treatment Overview', '09', NAVY);
  c.bulletList(toPointByPoint(disease.pharmacologicalTreatment), SLATE_TEXT, 8.3, NAVY);

  // 10 First-Line Treatment (Highlighted Recommended Box)
  c.sectionHeading('First-Line Treatment (Preferred Therapy)', '10', EMERALD_TEXT);
  c.calloutBox(
    'Guideline-Recommended First-Line Regimen',
    toPointByPoint(disease.firstLineTreatment),
    EMERALD_BG,
    EMERALD_BORDER,
    EMERALD_TEXT,
    SLATE_TEXT,
    EMERALD_TEXT
  );

  // 11 Alternative Treatment
  c.sectionHeading('Alternative / Second-Line Treatment', '11', TEAL_DARK);
  c.bulletList(toPointByPoint(disease.alternativeTreatment), SLATE_TEXT, 8.3, TEAL_DARK);

  // 12 Dedicated Drug Doses & Administration Table
  c.sectionHeading('Drug Doses & Administration (Dedicated Table)', '12', NAVY);
  if (detailed.dosingTable.length > 0) {
    autoTable(doc, {
      startY: c.y,
      margin: { left: MARGIN, right: MARGIN, top: 18, bottom: 16 },
      head: [['Drug & Class', 'Initial Dose', 'Target / Max', 'Route / Freq', 'Key Clinical Note']],
      body: detailed.dosingTable.map((r) => [
        `${pdfSafe(r.drug)}\n(${pdfSafe(r.drugClass)})`,
        pdfSafe(r.initialDose),
        pdfSafe(r.targetMaxDose),
        pdfSafe(r.routeFreq),
        pdfSafe(r.keyNote),
      ]),
      styles: {
        font: 'helvetica',
        fontSize: 7.25,
        cellPadding: 2.5,
        textColor: SLATE_TEXT,
        lineColor: BORDER,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      headStyles: { fillColor: NAVY, textColor: WHITE, fontStyle: 'bold', fontSize: 7.45 },
      alternateRowStyles: { fillColor: NAVY_SOFT },
      columnStyles: {
        0: { fontStyle: 'bold', textColor: NAVY, cellWidth: 38 },
        1: { cellWidth: 26 },
        2: { cellWidth: 28 },
        3: { cellWidth: 24 },
        4: { cellWidth: 68 },
      },
    });
    c.y = lastTableY(doc, c.y) + 4.5;
  }
  c.bulletList(toPointByPoint(disease.drugDosesAndAdministration), SLATE_TEXT, 8.1, NAVY);

  // 13 Mechanism of Action (MOA) Flowchart
  c.drawMoaFlow(extras.moaFlowTitle, extras.moaFlow, '13');
  c.bulletList(toPointByPoint(disease.mechanismOfAction), SLATE_TEXT, 8.1, TEAL_DARK);

  // 14 Contraindications and Precautions
  c.sectionHeading('Contraindications and Precautions', '14', AMBER_TEXT);
  c.calloutBox(
    'Screen Before Prescribing / Dispensing',
    toPointByPoint(disease.contraindicationsAndPrecautions),
    AMBER_BG,
    AMBER_BORDER,
    AMBER_TEXT,
    SLATE_TEXT,
    AMBER_TEXT
  );

  // 15 Dedicated Drug-by-Drug ADR Table
  c.sectionHeading('Adverse Drug Reactions (Drug-by-Drug Section)', '15', ROSE_TEXT);
  if (extras.adrTable.length > 0) {
    autoTable(doc, {
      startY: c.y,
      margin: { left: MARGIN, right: MARGIN, top: 18, bottom: 16 },
      head: [['Drug', 'Common ADRs', 'Serious / Boxed Warning', 'Mechanism', 'Management']],
      body: extras.adrTable.map((a) => [
        `${pdfSafe(a.drug)}\n(${pdfSafe(a.drugClass)})`,
        pdfSafe(a.commonAdrs),
        pdfSafe(a.seriousOrBoxed),
        pdfSafe(a.adrMechanism),
        pdfSafe(a.management),
      ]),
      styles: {
        font: 'helvetica',
        fontSize: 6.95,
        cellPadding: 2.35,
        textColor: SLATE_TEXT,
        lineColor: BORDER,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      headStyles: { fillColor: ROSE_TEXT, textColor: WHITE, fontStyle: 'bold', fontSize: 7.2 },
      alternateRowStyles: { fillColor: [255, 248, 248] },
      columnStyles: {
        0: { fontStyle: 'bold', textColor: NAVY, cellWidth: 29 },
        1: { cellWidth: 36 },
        2: { textColor: ROSE_TEXT, cellWidth: 39 },
        3: { cellWidth: 39 },
        4: { cellWidth: 41 },
      },
    });
    c.y = lastTableY(doc, c.y) + 4.5;
  }
  c.bulletList(toPointByPoint(disease.adverseDrugReactions), SLATE_TEXT, 8.1, ROSE_TEXT);

  // Critical Safety Alerts Box
  c.calloutBox(
    'CRITICAL PHARMACIST SAFETY ALERTS — VERIFY BEFORE DISPENSING',
    detailed.pharmacistSafetyAlerts,
    AMBER_BG,
    AMBER_BORDER,
    AMBER_TEXT,
    AMBER_TEXT,
    GOLD
  );

  // 16–20 Clinical Pharmacy Practice Sections
  c.sectionHeading('Drug Interactions', '16', NAVY);
  c.bulletList(toPointByPoint(disease.drugInteractions), SLATE_TEXT, 8.2, NAVY);

  c.sectionHeading('Dose Adjustment in Renal & Hepatic Impairment', '17', TEAL_DARK);
  c.calloutBox(
    'Organ-Function Dosing Guidance',
    toPointByPoint(disease.renalHepaticAdjustment),
    TEAL_BG,
    TEAL_BORDER,
    TEAL_DARK,
    SLATE_TEXT,
    TEAL_DARK
  );

  c.sectionHeading('Patient Counselling Points', '18', EMERALD_TEXT);
  c.bulletList(toPointByPoint(disease.patientCounselling), SLATE_TEXT, 8.2, EMERALD_TEXT);

  c.sectionHeading('Clinical Pharmacist Interventions', '19', NAVY);
  c.bulletList(toPointByPoint(disease.pharmacistInterventions), SLATE_TEXT, 8.2, TEAL);

  c.sectionHeading('Monitoring Parameters (Efficacy & Safety)', '20', INDIGO_TEXT);
  c.calloutBox(
    'Follow-Up Labs, Vitals & Clinical Response',
    toPointByPoint(disease.monitoringParameters),
    INDIGO_BG,
    INDIGO_BORDER,
    INDIGO_TEXT,
    SLATE_TEXT,
    INDIGO_TEXT
  );

  // 21 Visual Stepwise Treatment Algorithm
  c.drawAlgorithmStepper(disease.treatmentAlgorithm, '21');

  // 22 Clinical Case Summary
  c.sectionHeading('Clinical Case Summary', '22', TEAL);
  c.calloutBox(
    'Bedside Patient Case & Reasoning Takeaway',
    toPointByPoint(disease.clinicalCaseSummary),
    TEAL_BG,
    TEAL_BORDER,
    TEAL_DARK,
    SLATE_TEXT,
    TEAL
  );

  // 23 High-Yield Exam Pearls (Deep Navy + Gold Rail!)
  c.calloutBox(
    '23  |  KEY EXAMINATION PEARLS (HIGH-YIELD)',
    disease.keyExamPoints,
    NAVY,
    NAVY_MID,
    GOLD,
    [241, 245, 249],
    GOLD
  );

  // 24 Differential Diagnosis, Special Populations, Guidelines & Mnemonics
  c.sectionHeading('Differential Diagnosis, Special Populations & Mnemonics', '24', NAVY);
  c.calloutBox(
    'Differential Diagnosis to Exclude',
    supplement.differentialDiagnosis,
    NAVY_SOFT,
    BORDER,
    NAVY,
    SLATE_TEXT,
    NAVY
  );
  c.drawSpecialPopulations(supplement.specialPopulations);
  c.calloutBox(
    'Recent Guideline Updates',
    supplement.guidelineUpdates,
    NAVY_SOFT,
    BORDER,
    NAVY,
    SLATE_TEXT,
    TEAL
  );
  c.calloutBox(
    'High-Yield Memory Mnemonics',
    supplement.mnemonics,
    AMBER_BG,
    AMBER_BORDER,
    AMBER_TEXT,
    AMBER_TEXT,
    GOLD
  );

  // End-of-chapter clean study checklist (NO YouTube/video links)
  c.drawEndSignOff(disease.title, [
    'Review etiology, risk factors, and pathophysiology drug-action arrows.',
    'Confirm first-line regimen, exact starting/target doses, and renal/hepatic adjustments.',
    'Double-check serious/boxed ADRs, contraindications, and monitoring parameters.',
    'Self-test mastery using the chapter 60-MCQ practice session in the Clinical PharmD app.',
  ]);

  c.finalizeFooters();
  doc.save(`Clinical-PharmD-${slugFile(disease.title)}-Edition.pdf`);
}

export function downloadPharmacologyChapterPdf(
  moduleTopic: PharmacologyModuleTopic,
  detailed: PharmaDetailedChapter | undefined,
  moaItems: MoaFlowStep[],
  moduleDrugs: DrugMonograph[]
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const c = new PdfCursor(doc, moduleTopic.title, moduleTopic.category);

  c.drawCoverBanner(
    `PHARMACOLOGY  |  ${moduleTopic.category.toUpperCase()}`,
    moduleTopic.title,
    moduleTopic.summary,
    moduleTopic.sourceType === 'textbook'
      ? 'Textbook-depth pharmacology edition  |  Complete MOA, Doses & ADRs'
      : 'Textbook-depth notes + updated clinical guidance  |  Study Edition'
  );

  c.drawChapterIndex([
    { range: 'PART 01', label: 'Target Flow & Synthesis' },
    { range: 'PART 02', label: 'Classifications & Concepts' },
    { range: 'PART 03', label: 'MOA Flowchart & Tables' },
    { range: 'PART 04', label: 'Safety, Pearls & Drugs' },
  ]);

  if (detailed) {
    c.drawPathoFlow(detailed.flowTitle, detailed.flowStages, '01');
    c.calloutBox(
      'Point-by-Point Clinical Pharmacology Synthesis',
      toPointByPoint(detailed.narrative),
      TEAL_BG,
      TEAL_BORDER,
      TEAL_DARK,
      SLATE_TEXT,
      TEAL
    );
  }

  // Core Concepts & Classifications
  c.sectionHeading('Core Concepts & Classifications', '02', NAVY);
  moduleTopic.keyConcepts.forEach((kc, idx) => {
    c.calloutBox(
      `${String(idx + 1).padStart(2, '0')}.  ${kc.heading}`,
      toPointByPoint(kc.detail),
      idx % 2 === 0 ? WHITE : NAVY_SOFT,
      BORDER,
      NAVY,
      SLATE_TEXT,
      idx % 2 === 0 ? TEAL : NAVY
    );
  });

  // MOA Flowchart
  if (moaItems.length > 0) {
    c.drawMoaFlow(`Drug Mechanism of Action (MOA) — ${moduleTopic.category}`, moaItems, '03');
  }

  // Comparison Table & Safety Rules
  if (detailed) {
    if (detailed.tableRows.length > 0) {
      c.sectionHeading(detailed.tableTitle, '04', TEAL_DARK);
      autoTable(doc, {
        startY: c.y,
        margin: { left: MARGIN, right: MARGIN, top: 18, bottom: 16 },
        head: [['Item / Class', 'Target / Mechanism', 'Key Feature', 'Clinical Pearl']],
        body: detailed.tableRows.map((r) => [
          pdfSafe(r.item),
          pdfSafe(r.targetOrClass),
          pdfSafe(r.keyFeature),
          pdfSafe(r.clinicalNote),
        ]),
        styles: {
          font: 'helvetica',
          fontSize: 7.35,
          cellPadding: 2.5,
          textColor: SLATE_TEXT,
          lineColor: BORDER,
          lineWidth: 0.2,
          overflow: 'linebreak',
        },
        headStyles: { fillColor: NAVY, textColor: WHITE, fontStyle: 'bold' },
        alternateRowStyles: { fillColor: NAVY_SOFT },
        columnStyles: {
          0: { fontStyle: 'bold', textColor: NAVY, cellWidth: 36 },
          1: { cellWidth: 38 },
          2: { cellWidth: 48 },
          3: { cellWidth: 62 },
        },
      });
      c.y = lastTableY(doc, c.y) + 5;
    }

    c.calloutBox(
      'CRITICAL SAFETY RULES & BOARD EXAM TRAPS',
      detailed.safetyHighlights,
      AMBER_BG,
      AMBER_BORDER,
      AMBER_TEXT,
      AMBER_TEXT,
      GOLD
    );
  }

  // High-Yield Exam Pearls
  c.calloutBox(
    'HIGH-YIELD PHARMACOLOGY EXAM PEARLS',
    moduleTopic.examPearls,
    NAVY,
    NAVY_MID,
    GOLD,
    [241, 245, 249],
    GOLD
  );

  // Drug Monographs Summary Table
  if (moduleDrugs.length > 0) {
    c.sectionHeading(`Prototype & Class Drug Monographs (${moduleDrugs.length} Drugs)`, '05', TEAL);
    autoTable(doc, {
      startY: c.y,
      margin: { left: MARGIN, right: MARGIN, top: 18, bottom: 16 },
      head: [['Drug & Class', 'MOA', 'Adult Dosage', 'Major ADRs', 'Monitoring']],
      body: moduleDrugs.map((dr) => [
        `${pdfSafe(dr.genericName)}\n(${pdfSafe(dr.drugClass)})`,
        pdfSafe(dr.mechanismOfAction),
        pdfSafe(dr.adultDosage),
        pdfSafe(dr.adverseDrugReactions),
        pdfSafe(dr.monitoringParameters),
      ]),
      styles: {
        font: 'helvetica',
        fontSize: 6.9,
        cellPadding: 2.3,
        textColor: SLATE_TEXT,
        lineColor: BORDER,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      headStyles: { fillColor: TEAL_DARK, textColor: WHITE, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: TEAL_BG },
      columnStyles: {
        0: { fontStyle: 'bold', textColor: NAVY, cellWidth: 30 },
        1: { cellWidth: 44 },
        2: { cellWidth: 30 },
        3: { cellWidth: 42 },
        4: { cellWidth: 38 },
      },
    });
    c.y = lastTableY(doc, c.y) + 5;
  }

  // Clean end-of-module checklist (NO YouTube/video links)
  c.drawEndSignOff(moduleTopic.title, [
    'Master drug class prototypes, receptor/target selectivity, and molecular pathways.',
    'Review dose adjustments, boxed warnings, and critical safety exam traps.',
    'Reinforce retention with the 60-MCQ pharmacology session inside the app.',
  ]);

  c.finalizeFooters();
  doc.save(`Clinical-PharmD-${slugFile(moduleTopic.title)}-Edition.pdf`);
}

export function downloadPharmaUnitPdf(
  unit: PharmaUnit,
  detailed: PharmaDetailedChapter | undefined,
  moaItems: MoaFlowStep[],
  moduleDrugs: DrugMonograph[]
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const c = new PdfCursor(doc, `${unit.unitNumber}: ${unit.title}`, 'Pharmacology Unit Edition');

  c.drawCoverBanner(
    `PHARMACOLOGY  |  ${unit.unitNumber.toUpperCase()}`,
    unit.title,
    unit.overview,
    `${unit.chapters.length} Complete Chapters  |  Classifications, Line-by-Line Notes, Pearls & Drug Tables`
  );

  // Build quick-scan index from chapters (grouped cleanly into up to 4 slots)
  const chunkSize = Math.max(1, Math.ceil(unit.chapters.length / 4));
  const indexItems: { range: string; label: string }[] = [];
  for (let i = 0; i < unit.chapters.length; i += chunkSize) {
    const slice = unit.chapters.slice(i, i + chunkSize);
    const first = slice[0].chapterNumber;
    const last = slice[slice.length - 1].chapterNumber;
    indexItems.push({
      range: first === last ? `CH ${first}` : `CH ${first}-${last}`,
      label: slice[0].title.split(':')[0].split(',')[0].trim().slice(0, 28),
    });
  }
  c.drawChapterIndex(indexItems.slice(0, 4));

  // Optional target flow diagram
  if (detailed) {
    c.drawPathoFlow(detailed.flowTitle, detailed.flowStages, 'FLOW');
  }

  // Every chapter: Classification table + Line-by-line notes + Formulas/Rules
  unit.chapters.forEach((ch) => {
    c.sectionHeading(ch.title, ch.chapterNumber, NAVY);
    c.calloutBox(
      `Chapter ${ch.chapterNumber} Overview`,
      [ch.summary],
      NAVY_SOFT,
      BORDER,
      NAVY,
      SLATE_TEXT,
      TEAL
    );

    if (ch.classifications.length > 0) {
      c.ensure(24);
      autoTable(doc, {
        startY: c.y,
        margin: { left: MARGIN, right: MARGIN, top: 18, bottom: 16 },
        head: [['Drug Class / Group', 'Representative Drugs', 'Key Clinical Distinction']],
        body: ch.classifications.map((row) => [
          pdfSafe(row.group),
          pdfSafe(row.drugs),
          pdfSafe(row.keyDistinction),
        ]),
        styles: {
          font: 'helvetica',
          fontSize: 7.15,
          cellPadding: 2.35,
          textColor: SLATE_TEXT,
          lineColor: BORDER,
          lineWidth: 0.2,
          overflow: 'linebreak',
        },
        headStyles: { fillColor: NAVY, textColor: WHITE, fontStyle: 'bold', fontSize: 7.3 },
        alternateRowStyles: { fillColor: NAVY_SOFT },
        columnStyles: {
          0: { fontStyle: 'bold', textColor: NAVY, cellWidth: 42 },
          1: { cellWidth: 70 },
          2: { cellWidth: 72 },
        },
      });
      c.y = lastTableY(doc, c.y) + 4;
    }

    ch.lineByLineNotes.forEach((sec, idx) => {
      c.calloutBox(
        sec.heading,
        sec.points,
        idx % 2 === 0 ? WHITE : TEAL_BG,
        idx % 2 === 0 ? BORDER : TEAL_BORDER,
        TEAL_DARK,
        SLATE_TEXT,
        idx % 2 === 0 ? TEAL : NAVY
      );
    });

    if (ch.keyFormulasOrRules && ch.keyFormulasOrRules.length > 0) {
      c.calloutBox(
        'Key Equations, Conversions & Clinical Rules',
        ch.keyFormulasOrRules,
        AMBER_BG,
        AMBER_BORDER,
        AMBER_TEXT,
        AMBER_TEXT,
        GOLD
      );
    }
  });

  // High-Yield Unit Exam Pearls
  c.calloutBox(
    `${unit.unitNumber.toUpperCase()}  |  HIGH-YIELD EXAM PEARLS`,
    unit.unitExamPearls,
    NAVY,
    NAVY_MID,
    GOLD,
    [241, 245, 249],
    GOLD
  );

  // MOA Flowchart from linked prototype drugs
  if (moaItems.length > 0) {
    c.drawMoaFlow(`Prototype Drug Mechanism of Action (MOA) — ${unit.shortTitle}`, moaItems, 'MOA');
  }

  // Linked Drug Monographs Summary Table
  if (moduleDrugs.length > 0) {
    c.sectionHeading(`Prototype Drug Monographs (${moduleDrugs.length} Drugs)`, 'RX', TEAL);
    autoTable(doc, {
      startY: c.y,
      margin: { left: MARGIN, right: MARGIN, top: 18, bottom: 16 },
      head: [['Drug & Class', 'MOA', 'Adult Dosage', 'Major ADRs', 'Monitoring']],
      body: moduleDrugs.map((dr) => [
        `${pdfSafe(dr.genericName)}\n(${pdfSafe(dr.drugClass)})`,
        pdfSafe(dr.mechanismOfAction),
        pdfSafe(dr.adultDosage),
        pdfSafe(dr.adverseDrugReactions),
        pdfSafe(dr.monitoringParameters),
      ]),
      styles: {
        font: 'helvetica',
        fontSize: 6.85,
        cellPadding: 2.2,
        textColor: SLATE_TEXT,
        lineColor: BORDER,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      headStyles: { fillColor: TEAL_DARK, textColor: WHITE, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: TEAL_BG },
      columnStyles: {
        0: { fontStyle: 'bold', textColor: NAVY, cellWidth: 30 },
        1: { cellWidth: 44 },
        2: { cellWidth: 30 },
        3: { cellWidth: 42 },
        4: { cellWidth: 38 },
      },
    });
    c.y = lastTableY(doc, c.y) + 5;
  }

  // Clean end-of-unit checklist (NO YouTube/video links!)
  c.drawEndSignOff(`${unit.unitNumber}: ${unit.title}`, [
    'Review every drug class table, prototype, receptor selectivity, and signature distinction.',
    'Confirm critical boxed warnings, contraindications, organ adjustments, and antidotes.',
    'Reinforce unit recall using the 60-MCQ clinical session inside the Clinical PharmD app.',
  ]);

  c.finalizeFooters();
  doc.save(`Clinical-PharmD-${slugFile(unit.unitNumber + '-' + unit.shortTitle)}-Edition.pdf`);
}
