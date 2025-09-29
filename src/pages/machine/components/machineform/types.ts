export type Machine = {
  id: number;
  name: string;
  materialsRequired: string[];
  maxMaterialCart: number;
};

export const materialsOptions = ["Steel", "Plastic", "Aluminum", "Copper"];
