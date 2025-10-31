import { clsx } from "./clsx"
import { twMerge } from "./twMerge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
