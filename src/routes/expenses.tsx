import { createFileRoute } from '@tanstack/react-router';
import { Ledger } from '@/features/finance/ledger';
export const Route = createFileRoute('/expenses')({head:()=>({meta:[{title:'Expenses · Hisab'},{name:'description',content:'Track every purchase and meal without double counting.'},{property:'og:title',content:'Expenses · Hisab'},{property:'og:description',content:'Track every purchase and meal without double counting.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:ExpensesPage});
function ExpensesPage() { return <Ledger kind="expense"/>; }
