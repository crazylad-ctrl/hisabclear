import type { FinanceData, Transaction, Kind } from './model';
export const DEMO_MONTH = '2026-12';
function record(id: string, kind: Kind, title: string, category: string, rupees: number, day: number, paid = true, account = 'cash'): Transaction {
 return { id, kind, title, category, amount:rupees*100,date:`2026-12-${String(day).padStart(2,'0')}`,account_id:account,to_account_id:null,paid,notes:'',merchant:kind==='meal'?'Campus canteen':'',payment_method:account==='cash'?'Cash':'Bank transfer',recurring:false,created_at:`2026-12-${String(day).padStart(2,'0')}T12:00:00Z`,deleted_at:null };
}
export function demoData(): FinanceData {
 const transactions = [record('i1','income','Monthly allowance from Dad','Father',15000,1,true,'bank'),record('i2','income','Pocket money from Mom','Mother',5000,3),record('i3','income','Design freelance project','Freelance',2500,9,true,'digital')];
 for(let d=1;d<=14;d++) {
  transactions.push(record(`b${d}`,'meal','Tea & a morning bite','Breakfast',70,d,d%3===0));
  transactions.push(record(`l${d}`,'meal','Dal Bhat','Lunch',150,d,d%4===0));
  transactions.push(record(`d${d}`,'meal','Dal Bhat & vegetables','Dinner',180,d,d%3===0));
  if(d%2===0)transactions.push(record(`k${d}`,'meal','Momo & tea','Khaja',120,d,true));
 }
 transactions.push(record('e1','expense','Bus fare to college','Transportation',450,4),record('e2','expense','Notebooks & stationery','Education',750,5),record('e3','expense','Mobile data pack','Mobile and Internet',399,6),record('e4','expense','Weekend with friends','Entertainment',800,10),record('e5','expense','New college backpack','Shopping',1600,11,true,'bank'),record('e6','expense','College printing','Education',250,12),record('e7','expense','Bus fare','Transportation',150,14));
 return {transactions,allocations:[],accounts:[{id:'cash',name:'Cash wallet',type:'cash'},{id:'bank',name:'Bank account',type:'bank'},{id:'digital',name:'Digital wallet',type:'digital'}],budgets:[{id:'bf',month:DEMO_MONTH,category:'Food',amount:900000},{id:'bt',month:DEMO_MONTH,category:'Transportation',amount:200000},{id:'be',month:DEMO_MONTH,category:'Education',amount:250000},{id:'bo',month:DEMO_MONTH,category:'Total',amount:1800000},{id:'bs',month:DEMO_MONTH,category:'Savings',amount:500000}]};
}
