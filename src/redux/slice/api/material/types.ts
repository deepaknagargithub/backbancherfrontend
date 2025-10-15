export type Material = {
  id: number;
  name: string;
  timePerCart: number;
};

export type MaterialItem = {
  material_id: string;
  name: string;
  time_per_cart: number;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  deleted_by: string | null;
};
export type GetMaterialsResponse = {
  status: number;
  data: { status: number; data: MaterialItem[] };
};

export type CreateMaterialResponse = {
  status: number;
  data: MaterialItem;
};
