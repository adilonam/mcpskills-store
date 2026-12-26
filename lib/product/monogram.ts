export function productMonogram(title: string): string {
  const words = title
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
    .filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();

  return (words[0][0] + words[1][0]).toUpperCase();
}

export function isFreeAmount(amount: string | number | null | undefined): boolean {
  if (amount == null || amount === "") return false;
  return Number(amount) === 0;
}
