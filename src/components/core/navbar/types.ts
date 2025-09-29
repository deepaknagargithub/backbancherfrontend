interface SubmenuItem {
  title: string;
  url: string;
}

export interface MenuData {
  title: string;
  url?: string;
  submenu?: SubmenuItem[];
  modal?: boolean;
}
