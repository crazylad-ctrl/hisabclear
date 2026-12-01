import { createFileRoute } from '@tanstack/react-router';
import { Meals } from '@/features/finance/meals';
export const Route = createFileRoute('/meals')({head:()=>({meta:[{title:'Meals · Hisab'},{name:'description',content:'Track breakfast, lunch, dinner and khaja, and settle monthly meal bills.'},{property:'og:title',content:'Meals · Hisab'},{property:'og:description',content:'Track breakfast, lunch, dinner and khaja, and settle monthly meal bills.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Meals});

