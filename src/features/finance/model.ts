export type Kind = 'income' | 'expense' | 'meal' | 'settlement' | 'transfer' | 'refund' | 'adjustment';
export type Transaction = { id: string; kind: Kind; title: string; category: string; amount: number; date: string; account_id: string | null; to_account_id: string | null; paid: boolean; notes: string; merchant: string; payment_method: string; recurring: boolean; created_at: string; deleted_at: string | null };
export type Account = { id: string; name: string; type: string };
export type Allocation = { id: string; settlement_id: string; meal_id: string; amount: number };
export type Budget = { id: string; month: string; category: string; amount: number };
export type FinanceData = { transactions: Transaction[]; accounts: Account[]; allocations: Allocation[]; budgets: Budget[] };
export const mealCategories = ['Breakfast', 'Lunch', 'Dinner', 'Khaja', 'Other Food'];
export const expenseCategories = ['Transportation', 'Education', 'College', 'Stationery', 'Mobile and Internet', 'Clothing', 'Entertainment', 'Shopping', 'Healthcare', 'Personal Care', 'Subscriptions', 'Miscellaneous'];
export const incomeSources = ['Father', 'Mother', 'Both parents', 'Scholarship', 'Gift', 'Freelance', 'Other income'];
export const money = (paisa: number) => `Rs. ${new Intl.NumberFormat('en-NP', { maximumFractionDigits: paisa % 100 === 0 ? 0 : 2, minimumFractionDigits: paisa % 100 === 0 ? 0 : 2 }).format(paisa / 100)}`;
export function toPaisa(value: string): number {
  if (!/^\d+(\.\d{1,2})?$/.test(value)) throw new Error('Enter a positive amount with up to two decimal places.');
  const [whole = '0', fraction = ''] = value.split('.');
  const result = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  if (!Number.isSafeInteger(result) || result <= 0 || result > 100000000000) throw new Error('Enter a valid positive amount.');
  return result;
}
export const activeTransactions = (data: FinanceData) => data.transactions.filter(t => !t.deleted_at);
export function outstanding(t: Transaction, data: FinanceData): number {
  if (t.kind !== 'meal' || t.paid || t.deleted_at) return 0;
  const active = new Set(activeTransactions(data).map(x => x.id));
  return Math.max(0, t.amount - data.allocations.filter(a => a.meal_id === t.id && active.has(a.settlement_id)).reduce((s, a) => s + a.amount, 0));
}
export function mealStatus(t: Transaction, data: FinanceData) { return t.paid ? 'Paid' : outstanding(t, data) === 0 ? 'Settled' : 'Unpaid'; }
export function accountBalance(id: string, data: FinanceData): number {
  return activeTransactions(data).reduce((sum, t) => {
    if (t.to_account_id === id && t.kind === 'transfer') sum += t.amount;
    if (t.account_id !== id) return sum;
    if (['income', 'refund', 'adjustment'].includes(t.kind)) return sum + t.amount;
    if (t.paid && ['expense', 'meal', 'settlement', 'transfer'].includes(t.kind)) return sum - t.amount;
    return sum;
  }, 0);
}
export function summary(data: FinanceData, month: string) {
  const all = activeTransactions(data);
  const rows = all.filter(t => t.date.startsWith(month));
  const income = rows.filter(t => t.kind === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = rows.filter(t => ['expense', 'meal'].includes(t.kind)).reduce((s, t) => s + t.amount, 0) - rows.filter(t => t.kind === 'refund').reduce((s, t) => s + t.amount, 0);
  const balance = data.accounts.reduce((s, a) => s + accountBalance(a.id, data), 0);
  const debt = all.reduce((s, t) => s + outstanding(t, data), 0);
  const paidExpenses = rows.filter(t => t.paid && ['expense','meal'].includes(t.kind)).reduce((s, t) => s + t.amount, 0);
  return { income, expenses, balance, debt, savings: income - expenses, net: balance - debt, paidExpenses, unpaidMeals: all.filter(t => outstanding(t, data) > 0).length };
}
export function categoryTotals(data: FinanceData, month: string) {
  const result: Record<string, number> = {};
  activeTransactions(data).filter(t => t.date.startsWith(month) && ['expense','meal','refund'].includes(t.kind)).forEach(t => {
    const cat = t.kind === 'meal' ? 'Food' : t.category;
    result[cat] = (result[cat] ?? 0) + t.amount * (t.kind === 'refund' ? -1 : 1);
  });
  return result;
}
export function budgetLevel(spent: number, allocated: number) { const ratio = spent / allocated; return ratio >= 1 ? 'Exceeded' : ratio >= .9 ? '90% used' : ratio >= .7 ? '70% used' : 'On track'; }
export function settleDemo(data: FinanceData, amount: number, account: string, month: string, date: string): FinanceData {
  const debt = activeTransactions(data).filter(t => t.date.slice(0,7) <= month).reduce((s,t) => s + outstanding(t,data),0);
  if (amount > debt || amount > accountBalance(account,data) || amount <= 0) throw new Error('Payment exceeds debt or account balance.');
  const id = crypto.randomUUID(); let remaining = amount;
  const allocations = [...data.allocations];
  activeTransactions(data).filter(t => t.date.slice(0,7) <= month).sort((a,b) => a.date.localeCompare(b.date)).forEach(t => {
    const paid = Math.min(remaining,outstanding(t,data));
    if (paid > 0) { allocations.push({ id: crypto.randomUUID(), settlement_id:id,meal_id:t.id,amount:paid }); remaining -= paid; }
  });
  return { ...data, allocations, transactions:[...data.transactions,{id,kind:'settlement',title:'Monthly meal settlement',category:'Food',amount,date,account_id:account,to_account_id:null,paid:true,notes:'',merchant:'',payment_method:'Cash',recurring:false,created_at:new Date().toISOString(),deleted_at:null}] };
}
