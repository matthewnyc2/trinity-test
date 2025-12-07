export function isFieldEmpty(value: string): boolean {
  return !value || value.trim().length === 0;
}
