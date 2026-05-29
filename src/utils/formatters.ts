export function formatStudentCount(value: number) {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatPrice(value: number) {
  return `$${value}`;
}
