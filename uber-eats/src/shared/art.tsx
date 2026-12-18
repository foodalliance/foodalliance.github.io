import {brand,url} from '../site';
export function Logo(){
  return <a className="brand" href={url('home')} aria-label={brand.logo+" "+brand.accent+" "+brand.role+"首頁"}>
    <span className="brand-name">{brand.logo} <b>{brand.accent}</b></span>
    <span className="brand-role">{brand.role}</span>
  </a>
}
export function LineIcon(){
 return <svg className="line-icon" viewBox="0 0 44 42" fill="currentColor" aria-hidden="true">
  <path d="M42 18.35C42 9.26 33.03 2 22 2S2 9.26 2 18.35c0 8.13 7.12 14.9 16.72 16.14.64.14 1.52.44 1.77.99.18.57.21 1.17.07 1.75l-.26 1.62c-.08.48-.4 1.92 1.7 1.04 2.11-.89 11.41-6.73 15.58-11.55C40.45 25.15 42 21.95 42 18.35Z"/>
  <path d="M9 14v8h4.5m3-8v8m4 0v-8l5.7 8v-8m8.7 0H30v8h5m-5-4h4" fill="none" stroke="var(--line-ink,#06b84f)" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round"/>
 </svg>
}

export function FeatureArt({i}:{i:number}){
 const mint='#71E79C';
 return <svg className="benefit-art" viewBox="0 0 68 68" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 {i===0&&<>
  <path d="M11 25v31h46V25" fill="#fff"/><path d="M6 25 13 11h42l7 14z" fill={mint}/>
  <path d="M6 25v2a7 7 0 0 0 14 0v-2a0 0 0 0 1 0 0v2a7 7 0 0 0 14 0v-2 2a7 7 0 0 0 14 0v-2 2a7 7 0 0 0 14 0v-2" fill={mint}/>
  <path d="m20 25 3-14M34 25V11m14 14-3-14"/>
  <path d="M19 56V40h13v16m7-16h11v9H39z" fill={mint}/><path d="M6 56h56"/>
 </>}
 {i===1&&<>
  <path d="M30 51H9a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4h25a4 4 0 0 1 4 4v32" fill="#fff" transform="translate(7 2)"/>
  <path d="M20 23h17M20 31h12M20 39h7"/><rect x="21" y="5" width="15" height="8" rx="3" fill={mint}/>
  <path d="M25 51v4a5 5 0 0 0 5 5h29a5 5 0 0 0 5-5v-4H25Z" fill="#fff"/>
  <path d="M28 51a16 16 0 0 1 33 0Z" fill={mint}/><path d="M44.5 34v-5m-3.5 0h7"/><path d="M35 45q1.3-3 5-4"/>
 </>}
 {i===2&&<>
  <rect x="13" y="5" width="42" height="57" rx="6" fill="#fff"/>
  <rect x="18" y="11" width="32" height="39" rx="2" fill={mint}/>
  <path d="M31 56h6M26 30l6 6 11-12"/>
 </>}
 {i===3&&<>
  <path d="M6 23a6 6 0 0 1 6-6h9l5-7h16l5 7h9a6 6 0 0 1 6 6v27a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill={mint}/>
  <path d="M15 13h-4m40 12h4"/>
  <circle cx="34" cy="36" r="14" fill="white"/>
  <circle cx="34" cy="36" r="8" fill={mint}/>
 </>}
 </svg>
}
