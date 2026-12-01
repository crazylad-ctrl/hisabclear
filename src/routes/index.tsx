import { createFileRoute } from '@tanstack/react-router';
import { Overview } from '@/features/finance/overview';
export const Route = createFileRoute('/')({
 head:()=>({meta:[{title:'Hisab · Your Financial Overview'},{name:'description',content:'A clear picture of your income, expenses, available balance and unpaid meals in Nepalese Rupees.'},{property:'og:title',content:'Hisab · Your Financial Overview'},{property:'og:description',content:'Every rupee matters. Your personal finance and meal expense dashboard.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Overview,
});
