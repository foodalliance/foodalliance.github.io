import {brand, url, type Page} from '../site';
import {LineLink} from './contact';

const applicationPages: Page[] = [
 'home', 'join', 'faq', 'applicationTime', 'newBranch', 'takeover', 'signupContact', 'referral'
];

// The standalone guides use the same copy and keep their original fragment links.
export function SiteAbout({page, service=false, standalone=false}:{
 page:Page; service?:boolean; standalone?:boolean
}){
 if(page==='privacy'||page==='about')return null;
 const full=applicationPages.includes(page);
 const help=page==='merchantHelp'?'#existing':url('merchantHelp');
 const credit=<>本網站由 <strong>Uber Eats 官方授權通路合作夥伴</strong>「{brand.operator}」建置與營運，</>;
 const top=standalone&&page!=='operations'&&<a className="back-top" href="#home">回到頂端 ↑</a>;
 if(full)return <div id="about" className="site-info site-info-full">
   <div className="about-heading"><h2>關於本站</h2>{top}</div>
   <p>{credit}協助新店與分店申辦 <span className="site-product">Uber Eats</span>，包含申請資料準備、菜單建立、餐點拍攝及上線進度確認。</p>
   <p>已合作店家的訂單、帳務或設備問題，請<a href={help}><strong>聯絡商家客服</strong></a>。</p>
 </div>;
 return <div id="about" className="site-info site-info-brief" role="region" aria-label="關於本站">
   <p id={standalone&&(page==='bankMerger'||page==='operations')?'about-article':undefined}>
     {credit}提供新店與分店申辦服務。
   </p>
   <div className="site-info-links">
     <a href={url('join','process')}>了解申辦流程</a>
     {service&&(page==='storeInfo'?<a href={url('newBranch')}>分店申請</a>:<LineLink inline intent="signup">LINE 申辦</LineLink>)}
     <a href={help}>聯絡商家客服</a>
     {top}
   </div>
 </div>
}
