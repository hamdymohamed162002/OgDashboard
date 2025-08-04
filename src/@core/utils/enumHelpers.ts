export function mapEnum<T extends Record<string, unknown>, U>(
  obj: T,
  mapFn: (value: unknown) => U
): U[] {
  const values = Object.values(obj).slice(0, Math.ceil(Object.values(obj).length / 2));
  return values.map(mapFn);
}

export function getKeyByValue<T extends Record<string, unknown>>(
  obj: T,
  value: unknown
): string | undefined {
  return Object.keys(obj).find((key) => obj[key] === value);
}