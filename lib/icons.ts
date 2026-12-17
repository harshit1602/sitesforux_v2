// One Phosphor icon per subcategory slug — shared by the desktop mega-menu
// and the mobile drawer. Import only from client components.
import type { ElementType } from "react";
import {
  ImageSquareIcon,
  PaletteIcon,
  ShapesIcon,
  PaintBrushIcon,
  ImageIcon,
  DeviceMobileIcon,
  TextAaIcon,
  LayoutIcon,
  BrowserIcon,
  BookOpenIcon,
  FileTextIcon,
  CompassIcon,
  PenNibIcon,
  CodeIcon,
  LightningIcon,
} from "@phosphor-icons/react";

const SUB_ICONS: Record<string, ElementType> = {
  // Assets
  background: ImageSquareIcon,
  colors: PaletteIcon,
  icons: ShapesIcon,
  illustrations: PaintBrushIcon,
  images: ImageIcon,
  mockups: DeviceMobileIcon,
  typography: TextAaIcon,
  // Inspiration
  "app-design": DeviceMobileIcon,
  "visual-frameworks": LayoutIcon,
  "web-design": BrowserIcon,
  // Resources
  books: BookOpenIcon,
  "case-studies": FileTextIcon,
  fundamentals: CompassIcon,
  // Tools
  design: PenNibIcon,
  development: CodeIcon,
  productivity: LightningIcon,
};

/** Icon for a subcategory slug, falling back to a generic shape. */
export function getSubcategoryIcon(slug: string): ElementType {
  return SUB_ICONS[slug] ?? ShapesIcon;
}
