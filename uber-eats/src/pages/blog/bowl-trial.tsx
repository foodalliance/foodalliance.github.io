import {useState, type ReactNode} from 'react';
import {RotateCcw, ReceiptText} from 'lucide-react';

type Choice = [string, number];
function Picks({title,values,selected,select,multiple=false}:{title:string;values:Choice[];selected:number[];select:(i:number)=>void;multiple?:boolean}){
 return <fieldset className="bowl-picks"><legend>{title}</legend>
  <div>{values.map(([label,price],i)=><label key={label}>
   <input type={multiple?'checkbox':'radio'} name={title} checked={selected.includes(i)} onChange={()=>select(i)}/>
   <span>{label}{price>0&&<small>＋{price}</small>}</span>
  </label>)}</div>
 </fieldset>
}
function toggle(ids:number[],id:number){return ids.includes(id)?ids.filter(n=>n!==id):[...ids,id].sort((a,b)=>a-b)}
function Trial({children,reset,receipt,total}:{children:ReactNode;reset:()=>void;receipt:ReactNode;total:number}){
 return <div className="menu-demo">
  <div className="demo-head"><b>試選餐點</b><span>示範價格</span><button type="button" onClick={reset}><RotateCcw size={15} aria-hidden="true"/>重設</button></div>
  <div className="demo-body">
   <div className="demo-fields">{children}</div>
   <div className="demo-receipt" aria-live="polite" aria-atomic="true">
    <div className="receipt-title"><ReceiptText size={18} aria-hidden="true"/>廚房備餐單</div>
    {receipt}
    <div className="receipt-total">餐點小計<b>{total} 元</b></div>
   </div>
  </div>
 </div>
}
const noodles:Choice[]=[['冬粉',20],['烏龍麵',30]];
const spice:Choice[]=[['不辣',0],['小辣',0],['中辣',0]];
const sides:Choice[]=[['青江菜',25],['高麗菜',25],['豆干',15],['豬肉片',45]];
const bowlNames=['第一碗','第二碗'];
const startingBowls=[{main:0,heat:0,add:[0,2]},{main:1,heat:1,add:[1,3]}];
export function BowlTrial(){
 const [bowls,setBowls]=useState(startingBowls);
 const [active,choose]=useState(1);
 const bowl=bowls[active];
 function edit(change:Partial<typeof bowl>){
  setBowls(current=>current.map((b,i)=>i===active?{...b,...change}:b))
 }
 const costs=bowls.map(b=>noodles[b.main][1]+b.add.reduce((sum,index)=>sum+sides[index][1],0));
 const receipt=bowls.map((b,i)=><div className="receipt-line" key={i}>
  <div><b>{bowlNames[i]} · {spice[b.heat][0]}</b><b>{costs[i]} 元</b></div>
  <p>{[noodles[b.main][0],...b.add.map(id=>sides[id][0])].join('、')}</p>
 </div>);
 return <Trial reset={()=>{setBowls(startingBowls);choose(1)}} total={costs[0]+costs[1]} receipt={receipt}>
  <div className="bowl-switch" role="group" aria-label="選擇要調整的碗">{bowlNames.map((label,i)=>
   <button type="button" key={i} aria-pressed={active===i} onClick={()=>choose(i)}>{label}</button>)}</div>
  <Picks title="主食" values={noodles} selected={[bowl.main]} select={main=>edit({main})}/>
  <Picks title="辣度" values={spice} selected={[bowl.heat]} select={heat=>edit({heat})}/>
  <Picks title="配料（可複選）" values={sides} selected={bowl.add} select={id=>edit({add:toggle(bowl.add,id)})} multiple/>
 </Trial>
}

const meats:Choice[]=[['豬肉片',0],['牛肉片',10]];
const veg:Choice[]=[['經典菜盤',0],['全蔬菜盤',0]];
const carbs:Choice[]=[['白飯',0],['冬粉',0]];
const soups:Choice[]=[['昆布湯',0],['麻辣湯',20]];
const more:Choice[]=[['加牛肉',90],['凍豆腐',15]];
const standard={meat:0,side:0,carb:0,soup:0,add:[] as number[]};
export function PotTrial(){
 const [pot,setPot]=useState(standard);
 const {meat,side,carb,soup,add}=pot;
 const extraMeat=add.includes(0);
 const portions=meat?(extraMeat?'牛肉兩盤':'牛肉一盤'):(extraMeat?'豬肉、牛肉各一盤':'豬肉一盤');
 const fees=[meats[meat],soups[soup],...add.map(i=>more[i])].map(choice=>choice[1]).filter(Boolean);
 const total=fees.reduce((sum,amount)=>sum+amount,200);
 const receipt=<>
  <div className="receipt-line"><b>{portions}</b>
   <p>{[veg[side][0],carbs[carb][0],soups[soup][0],...(add.includes(1)?['凍豆腐']:[])].join('、')}</p>
  </div>
  <div className="receipt-line"><b>基本鍋 200 元</b>
   <p>{fees.length?[meat?'換牛肉 ＋10':'',soup?'麻辣湯 ＋20':'',...add.map(i=>more[i].join(' ＋'))].filter(Boolean).join('、'):'配餐都包含在鍋價內'}</p>
  </div>
 </>;
 return <Trial reset={()=>setPot(standard)} receipt={receipt} total={total}>
  <Picks title="肉品" values={meats} selected={[meat]} select={meat=>setPot({...pot,meat})}/>
  <Picks title="菜盤" values={veg} selected={[side]} select={side=>setPot({...pot,side})}/>
  <Picks title="主食" values={carbs} selected={[carb]} select={carb=>setPot({...pot,carb})}/>
  <Picks title="湯底" values={soups} selected={[soup]} select={soup=>setPot({...pot,soup})}/>
  <Picks title="額外加購（可複選）" values={more} selected={add} select={id=>setPot({...pot,add:toggle(add,id)})} multiple/>
 </Trial>
}
