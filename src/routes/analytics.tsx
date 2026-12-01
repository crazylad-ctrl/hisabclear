import { createFileRoute } from '@tanstack/react-router';
import { Analytics } from '@/features/finance/analytics';
export const Route = createFileRoute('/analytics')({head:()=>({meta:[{title:'Analytics · Hisab'},{name:'description',content:'Analyze spending patterns and download monthly reports.'},{property:'og:title',content:'Analytics · Hisab'},{property:'og:description',content:'Analyze spending patterns and download monthly reports.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Analytics});

