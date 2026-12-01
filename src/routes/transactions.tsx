import { createFileRoute } from '@tanstack/react-router';
import { Ledger } from '@/features/finance/ledger';
export const Route = createFileRoute('/transactions')({head:()=>({meta:[{title:'Transactions · Hisab'},{name:'description',content:'Search your complete financial ledger.'},{property:'og:title',content:'Transactions · Hisab'},{property:'og:description',content:'Search your complete financial ledger.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:TransactionsPage});
function TransactionsPage() { return <Ledger/>; }
