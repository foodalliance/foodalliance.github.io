import {ArrowUpRight} from 'lucide-react';
export const applicationForm='https://forms.gle/Rm3iXWisgww64oft7';

export function ApplicationEntry(){
 return <aside className="application-entry" aria-labelledby="application-title">
  <div className="wrap">
   <div>
    <strong id="application-title">準備好申辦了嗎？</strong>
    <p id="application-note">Google 表單需填寫負責人身分證字號。只想先了解費用，可直接用 LINE 詢問。</p>
   </div>
   <a href={applicationForm} target="_blank" rel="noopener noreferrer" aria-describedby="application-note" className="btn dark">
    填寫完整申辦資料<ArrowUpRight aria-hidden="true" size={19}/>
   </a>
  </div>
 </aside>
}
