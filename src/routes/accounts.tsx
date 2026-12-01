import { createFileRoute } from '@tanstack/react-router';
import { Accounts } from '@/features/finance/planning';
export const Route = createFileRoute('/accounts')({head:()=>({meta:[{title:'Accounts · Hisab'},{name:'description',content:'Manage your cash, bank and digital wallet balances.'},{property:'og:title',content:'Accounts · Hisab'},{property:'og:description',content:'Manage your cash, bank and digital wallet balances.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Accounts});

