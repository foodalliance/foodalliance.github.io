import {ArrowUpRight} from 'lucide-react';
import {LineLink} from './contact';

export const applicationForm='https://forms.gle/Rm3iXWisgww64oft7';

export function ApplicationOptions(){
 return <div className="apply-options" role="group" aria-label="選擇申請方式">
  <div>
   <strong id="application-title">想加快申請進度？</strong>
   <a className="btn dark" href={applicationForm} target="_blank" rel="noopener noreferrer" aria-describedby="application-title">
    直接填寫完整資料<ArrowUpRight aria-hidden="true" size={18}/>
   </a>
  </div>
  <div>
   <strong>想先了解申請流程？</strong>
   <LineLink intent="signup">用 LINE 聯繫專員</LineLink>
  </div>
 </div>
}

export function ApplicationEntry(){
 return <aside className="application-entry" aria-label="申辦與諮詢">
  <div className="wrap"><ApplicationOptions/></div>
 </aside>
}
