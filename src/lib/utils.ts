import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import {nanoid} from "nanoid"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function createShortCode(id: number): string {

  const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let code = "";
  let num = id;
  while (num > 0) {
    code = BASE62[num % 62] + code;
    num = Math.floor(num / 62);
  }

  if (code.length < 7) {
    code = nanoid(7 - code.length) + code;
  }
  
  console.log("Generated shortcode: ", code)
  return code;
}