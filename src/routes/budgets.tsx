import { createFileRoute } from '@tanstack/react-router';
import { Budgets } from '@/features/finance/planning';
export const Route = createFileRoute('/budgets')({head:()=>({meta:[{title:'Budgets · Hisab'},{name:'description',content:'Plan monthly spending and savings targets.'},{property:'og:title',content:'Budgets · Hisab'},{property:'og:description',content:'Plan monthly spending and savings targets.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Budgets});

