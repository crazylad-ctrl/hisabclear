import { createFileRoute } from '@tanstack/react-router';
import { Settings } from '@/features/finance/settings';
export const Route = createFileRoute('/settings')({head:()=>({meta:[{title:'Settings · Hisab'},{name:'description',content:'Manage your profile, reminders, backups and imports.'},{property:'og:title',content:'Settings · Hisab'},{property:'og:description',content:'Manage your private personal finance workspace.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Settings});
