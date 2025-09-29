import { ReactElement } from "react";

export interface IRoute {
  key: string;
  path: string;
  element: ReactElement;
  name?: string;
  menu?: boolean;
  children?: IRoute[];
}
