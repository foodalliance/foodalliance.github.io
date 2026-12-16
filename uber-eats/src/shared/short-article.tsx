import type {ReactNode} from 'react';
import {articles, updatedDates, pages, url, type Article} from '../site';
import {CopyLesson} from './copy-lesson';

export function ShortArticle({page,lead,visual,children}:{
 page:Article;lead:ReactNode;visual:ReactNode;children:ReactNode
}){
 const post=articles[page];
 const updated=updatedDates[page];
 const date=updated??post.published;
 return <article className="wrap short-article">
  <div className="short-tools">
   <div className="crumb" role="navigation" aria-label="導覽路徑">
    <a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span>
    <a href={url(post.section)}>{pages[post.section].label}</a><span aria-hidden="true">／</span>
    <span aria-current="page">{post.label}</span>
   </div>
   <CopyLesson page={page} lesson={{id:'',short:post.label}}/>
  </div>
  <div className="short-intro">
   <div>
    <div className="short-meta">{post.category}<time dateTime={date}>{updated?'更新':'發布'}於 {date.replaceAll('-','.')}</time></div>
    <h1>{post.headline}</h1>
    {lead}
   </div>
   {visual}
  </div>
  {children}
  {['combo','teaOptions','luwei','hotpot'].includes(page)&&<nav className="case-return" aria-label="更多菜單教學">
   <a href={url('editing','examples')}>← 看其他店型案例</a>
   <a href={url('editing','start')}>菜單設定全攻略 →</a>
  </nav>}
 </article>
}
