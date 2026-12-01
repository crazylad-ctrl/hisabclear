import { describe,expect,it } from 'vitest';
import { accountBalance,summary,settleDemo,toPaisa,type FinanceData,type Transaction } from './model';
const tx=(id:string,kind:Transaction['kind'],amount:number,paid=true,account='cash',to:string|null=null):Transaction=>({id,kind,title:id,category:kind==='meal'?'Lunch':'Father',amount,date:'2026-12-01',account_id:account,to_account_id:to,paid,notes:'',merchant:'',payment_method:'Cash',recurring:false,created_at:`2026-12-01T00:00:0${id.length}Z`,deleted_at:null});
const base=(transactions:Transaction[]):FinanceData=>({transactions,allocations:[],budgets:[],accounts:[{id:'cash',name:'Cash',type:'cash'},{id:'bank',name:'Bank',type:'bank'}]});
describe('student finance rules',()=>{
 it('adds NPR 5,000 received from parents to available balance',()=>expect(summary(base([tx('in','income',500000)]),'2026-12').balance).toBe(500000));
 it('records unpaid NPR 150 lunch as food expense and debt without reducing cash',()=>{const s=summary(base([tx('in','income',500000),tx('lunch','meal',15000,false)]),'2026-12');expect([s.expenses,s.debt,s.balance]).toEqual([15000,15000,500000]);});
 it('reduces cash by paid NPR 200 dinner and leaves debt unchanged',()=>{const s=summary(base([tx('in','income',500000),tx('dinner','meal',20000)]),'2026-12');expect([s.expenses,s.debt,s.balance]).toEqual([20000,0,480000]);});
 it('settles NPR 3,000 without counting food again',()=>{const d=base([tx('in','income',500000),tx('m','meal',300000,false)]);const s=summary(settleDemo(d,300000,'cash','2026-12','2026-12-31'),'2026-12');expect([s.balance,s.debt,s.expenses]).toEqual([200000,0,300000]);});
 it('leaves NPR 1,000 owed after paying NPR 2,000 of NPR 3,000',()=>{const d=base([tx('in','income',500000),tx('m','meal',300000,false)]);const s=summary(settleDemo(d,200000,'cash','2026-12','2026-12-31'),'2026-12');expect([s.debt,s.balance]).toEqual([100000,300000]);});
 it('moves NPR 500 from cash to bank without changing total available money',()=>{const d=base([tx('in','income',500000),tx('move','transfer',50000,true,'cash','bank')]);expect([accountBalance('cash',d),accountBalance('bank',d),summary(d,'2026-12').balance]).toEqual([450000,50000,500000]);});
 it('stores rupees as integer paisa',()=>expect(toPaisa('150.25')).toBe(15025));
});
