export interface Machine {
  id: number;
  name: string;
  materialsRequired: string[];
  maxMaterialCart: number;
  // add more fields if backend returns them
}
