export interface Phone {
  id: number;
  BrandName: string;
  Desc: string;
  Chipset: string;
  Ram: string;
  Battery: string;
  Camera: string;
  Display: string;
  Price: string;
  selected?: boolean;  // optional property, useful for UI (checkbox, selection, etc.)
}
