import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { demoData } from './demo';
import { settleDemo, type FinanceData, type Transaction, type Kind } from './model';
const empty: FinanceData = {transactions:[],accounts:[],allocations:[],budgets:[]};
export type Entry = { action: 'add'|'edit'|'settle'|'delete'|'account'; id?: string; kind?: Kind; title?: string; category?: string; amount?: number; date?: string; account_id?: string; to_account_id?: string; paid?: boolean; notes?: string; merchant?: string; payment_method?: string; recurring?: boolean; month?: string; name?: string; type?: string };
type Context = { data:FinanceData; user:User|null; ready:boolean; loading:boolean; error:Error|null; demo:boolean; setDemo:(v:boolean)=>void; month:string; setMonth:(v:string)=>void; mutate:(entry:Entry)=>Promise<void>; refresh:()=>Promise<void>; name:string; setName:(v:string)=>void; authOpen:boolean; setAuthOpen:(v:boolean)=>void };
const FinanceContext = createContext<Context|null>(null);
async function readAll<T>(table: 'transactions'|'accounts'|'settlement_allocations'|'budgets') {
 const all:T[]=[];
 for(let start=0;;start+=1000) { const {data,error}=await supabase.from(table).select('*').order('id').range(start,start+999); if(error)throw error; const rows=data as unknown as T[]; all.push(...rows); if(rows.length<1000)break; }
 return all;
}
export function FinanceProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null); const [ready,setReady]=useState(false); const [demo,setDemo]=useState(true); const [sample,setSample]=useState(demoData); const [month,setMonth]=useState('2026-12'); const [name,setName]=useState(''); const [authOpen,setAuthOpen]=useState(false); const qc=useQueryClient();
 useEffect(()=>{
  let mounted=true;
  const sync=async()=>{const {data}=await supabase.auth.getUser();if(mounted){setUser(data.user);setReady(true);if(data.user){setDemo(false);setMonth(new Date().toISOString().slice(0,7));const p=await supabase.from('profiles').select('display_name').eq('id',data.user.id).maybeSingle();if(mounted)setName(p.data?.display_name??'');setAuthOpen(false);}}};
  void sync();
  const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{if(['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event)){if(event==='SIGNED_OUT'){setUser(null);qc.removeQueries({queryKey:['finance']});}else{void sync();void qc.invalidateQueries({queryKey:['finance']});}}});
  return()=>{mounted=false;subscription.unsubscribe();};
 },[qc]);
 const query=useQuery({queryKey:['finance',user?.id],enabled:!!user&&!demo,queryFn:async():Promise<FinanceData>=>{const [transactions,accounts,allocations,budgets]=await Promise.all([readAll<Transaction>('transactions'),readAll<FinanceData['accounts'][number]>('accounts'),readAll<FinanceData['allocations'][number]>('settlement_allocations'),readAll<FinanceData['budgets'][number]>('budgets')]);return {transactions,accounts,allocations,budgets};},refetchOnWindowFocus:true,refetchInterval:30000});
 const refresh=async()=>{await qc.invalidateQueries({queryKey:['finance']});};
 const mutate=async(entry:Entry)=>{
  if(demo){
   if(entry.action==='settle')setSample(d=>settleDemo(d,entry.amount??0,entry.account_id??'',entry.month??month,entry.date??''));
   else if(entry.action==='account')setSample(d=>({...d,accounts:[...d.accounts,{id:crypto.randomUUID(),name:entry.name??'',type:entry.type??'cash'}]}));
   else if(entry.action==='delete')setSample(d=>({...d,transactions:d.transactions.map(t=>t.id===entry.id?{...t,deleted_at:new Date().toISOString()}:t)}));
   else { const t:Transaction={id:entry.id??crypto.randomUUID(),kind:entry.kind??'expense',title:entry.title??'',category:entry.category??'',amount:entry.amount??0,date:entry.date??'',account_id:entry.account_id??null,to_account_id:entry.to_account_id??null,paid:entry.paid??true,notes:entry.notes??'',merchant:entry.merchant??'',payment_method:entry.payment_method??'Cash',recurring:entry.recurring??false,created_at:new Date().toISOString(),deleted_at:null};setSample(d=>({...d,transactions:entry.action==='edit'?d.transactions.map(x=>x.id===t.id?t:x):[...d.transactions,t]})); }
  }else{
   if(!user){setAuthOpen(true);throw new Error('Sign in to save your records.');}
   const {error}=await supabase.rpc('finance_action',{payload:JSON.parse(JSON.stringify(entry))});if(error)throw new Error(error.message);await refresh();
  }
  toast.success(demo?'Updated in demo mode':'Your record is saved');
 };
 return <FinanceContext.Provider value={{data:demo?sample:query.data??empty,user,ready,loading:!demo&&query.isLoading,error:query.error,demo,setDemo,month,setMonth,mutate,refresh,name,setName,authOpen,setAuthOpen}}>{children}</FinanceContext.Provider>;
}
export function useFinance(){const ctx=useContext(FinanceContext);if(!ctx)throw new Error('Missing finance provider');return ctx;}
