declare module "react-simple-captcha" {
  import { FC } from "react";

  export const loadCaptchaEnginge: (
    numberOfCharacters: number,
    bgColor?: string,
    textColor?: string
  ) => void;
  export const validateCaptcha: (
    userValue: string,
    reload?: boolean
  ) => boolean;
  export const LoadCanvasTemplate: FC;
  export const LoadCanvasTemplateNoReload: FC;
}
