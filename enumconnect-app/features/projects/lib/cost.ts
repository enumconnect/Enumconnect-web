export const SERVICE_FEE_RATE = 0.1;

export function projectCost(enumerators: number, payPerEnumerator: number) {
  const fieldwork = enumerators * payPerEnumerator;
  const fee = Math.round(fieldwork * SERVICE_FEE_RATE);
  return { fieldwork, fee, total: fieldwork + fee };
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}