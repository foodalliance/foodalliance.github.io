import {articles,dial,signup,url,type Page} from '../site';
import {LineLink,PhoneLink,event} from './contact';

type Mode='signup'|'branch'|'guide'|'support';
type Action={heading:string;lead:string;button:string};
const standard:Action={
 heading:'準備申辦新店或新增分店？',
 lead:'傳店名和地區給專員，先了解適合的方案。',
 button:'加 LINE 找申辦專員'
};
const actions:Record<Mode,Action>={
 signup:standard,
 branch:{heading:'分店申請表填好了嗎？',lead:'填好後，請用 LINE 告訴專員分店名稱和預計開幕日。',button:'加 LINE 聯絡申辦專員'},
 guide:{...standard},
 support:{...standard}
};
// Assign a mode or override individual fields without duplicating article markup.
const overrides:Partial<Record<Page,Partial<Action>&{mode?:Mode}>>={
 newBranch:{mode:'branch'},
 menuBatch:{mode:'support'},
 menuOrder:{mode:'guide'}
};
export function isSupportPage(page:Page){
 return overrides[page]?.mode==='support'||(page in articles && articles[page as keyof typeof articles].topic==='service');
}
export function ArticleActions({page}:{page:Page}){
 const override=overrides[page];
 const mode=override?.mode??(isSupportPage(page)?'support':page in articles?'signup':'guide');
 const action={...actions[mode],...override};
 if(page==='referral')return <section className="reader-end" id="line">
  <div className="wrap">
   <div><h2>準備介紹朋友開店？</h2><p>把這篇文章和你的完整店名傳給朋友，讓新店直接聯絡專員。</p><PhoneLink signup/></div>
   <div className="reader-buttons"><LineLink intent="signup">加 LINE 找申辦專員</LineLink><a className="text-link" href="#register">回看 LINE 訊息範例</a></div>
  </div>
 </section>;
 if(page==='signupContact')return null;
 if(mode==='support'||mode==='guide')return <section className="reader-service" id="line">
  <div className="wrap">
   {page!=='merchantHelp'&&<a href={url('merchantHelp')}>訂單、帳款或設備問題？聯絡商家客服 →</a>}
   {page==='storeInfo'?<p>準備另開分店？ <a href={url('newBranch')}>查看分店申請步驟</a></p>:<p>準備開分店或推薦朋友加入？ <LineLink inline intent="signup">加 LINE 找申辦專員</LineLink></p>}
  </div>
 </section>;
 return <section className="reader-end" id="line">
  <div className="wrap">
   <div><h2>{action.heading}</h2>
    <p>{action.lead}{mode==='branch'?<a href="#owner">回到分店申請步驟</a>:<>已合作的店家可查閱<a href={url('merchantHelp')}>商家客服聯繫方式</a>。</>}</p>
    <PhoneLink signup/>
   </div>
   <div className="reader-buttons">
    <LineLink intent="signup">{action.button}</LineLink>
    <a href={dial(signup.phone)} className="text-link" onClick={()=>event('click_phone')}>電話諮詢</a>
   </div>
  </div>
 </section>
}
