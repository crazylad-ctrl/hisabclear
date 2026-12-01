import { createFileRoute } from '@tanstack/react-router';
import { Ledger } from '@/features/finance/ledger';
export const Route = createFileRoute('/income')({head:()=>({meta:[{title:'Income · Hisab'},{name:'description',content:'Track money from parents and other income sources.'},{property:'og:title',content:'Income · Hisab'},{property:'og:description',content:'Track money from parents and other income sources.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:IncomePage});
function IncomePage() { return <Ledger kind="income"/>; }
