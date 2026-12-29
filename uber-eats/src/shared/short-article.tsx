import {Share2} from 'lucide-react';
import {useState,useEffect,type ReactNode} from 'react';
import {articles, updatedDates, pages, url, type Article} from '../site';

function ColumnLinks({page}:{page:Article}){
 const post=articles[page];
 const [available,setAvailable]=useState(false);
 const [failed,setFailed]=useState(false);
 useEffect(()=>setAvailable(typeof navigator.share==='function'),[]);
 async function share(){
  setFailed(false);
  try{await navigator.share({title:post.headline,url:new URL(url(page),location.origin).href})}
  catch(error){if(!(error instanceof DOMException&&error.name==='AbortError'))setFailed(true)}
 }
 return <nav aria-label="專欄文章導覽" className="journal-back">
  <a href={url('blog',post.topic)}>← 回到{post.category}</a>
  <a href={url('blog','catalog')}>全部文章</a>
  {available&&<button type="button" onClick={share}><Share2 size={17} aria-hidden="true"/>分享文章</button>}
  {failed&&<span role="status">請使用瀏覽器的分享功能。</span>}
 </nav>
}

export function ShortArticle({page,lead,visual,children,headline}:{
 page:Article;headline?:ReactNode;lead:ReactNode;visual:ReactNode;children:ReactNode
}){
 const post=articles[page];
 const updated=updatedDates[page];
 const date=updated??post.published;
 return <article className="wrap short-article">
  <div className="short-tools">
   <div className="crumb" role="navigation" aria-label="導覽路徑">
    <a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span>
    <a href={url(post.section)}>{pages[post.section].label}</a><span aria-hidden="true">／</span>
    {post.section==='blog'&&<><a href={url('blog',post.topic)}>{post.category}</a><span aria-hidden="true">／</span></>}
    <span aria-current="page">{post.label}</span>
   </div>

  </div>
  <div className="short-intro">
   <div>
    <div className="short-meta">{post.category}<time dateTime={date}>{updated?'更新':'發布'}於 {date.replaceAll('-','.')}</time></div>
    <h1>{headline??post.headline}</h1>
    {lead}
   </div>
   {visual}
  </div>
  {children}
  {['combo','teaOptions','luwei','hotpot'].includes(page)&&<nav className="case-return" aria-label="更多菜單教學">
   <a href={url('editing','examples')}>← 看其他店型案例</a>
   <a href={url('editing','start')}>菜單設定全攻略 →</a>
  </nav>}
  {post.section==='blog'&&<ColumnLinks page={page}/>}
 </article>
}
