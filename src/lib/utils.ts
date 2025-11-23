import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatWalletAddress(address: string, chars = 4) {
  if (!address) return '';
  return `${address.substring(0, chars + 2)}...${address.substring(
    address.length - chars
  )}`;
}
