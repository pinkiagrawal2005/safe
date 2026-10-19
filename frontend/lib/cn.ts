export type ClassValue = string | number | null | undefined | false;

/**
 * Joins class names, dropping falsy values.
 * Small local helper so we do not need an extra dependency.
 */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
