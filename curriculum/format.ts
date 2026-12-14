export function gradeLabel(grades: number[]): string {
  const sorted = [...grades].sort((a, b) => a - b);
  if (sorted.length === 0) {
    return "Grades 5–8";
  }
  if (sorted.length === 1) {
    return `Grade ${sorted[0]}`;
  }
  const contiguous = sorted.every((grade, index) => index === 0 || grade === sorted[index - 1]! + 1);
  if (contiguous) {
    return `Grades ${sorted[0]}–${sorted[sorted.length - 1]}`;
  }
  return `Grades ${sorted.join(", ")}`;
}
