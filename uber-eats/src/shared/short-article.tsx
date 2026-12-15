import type {ReactNode} from 'react';
import {articles, OPERATOR, updatedDates, pages, url, type Article} from '../site';
import {CopyLesson} from './copy-lesson';

export function ShortArticle({page,lead,visual,children}:{
 page:Article;lead:ReactNode;visual:ReactNode;children:ReactNode
}){
 const post=articles[page];
 const updated=updatedDates[page];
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
    <div className="short-meta">{post.category}<time dateTime={post.published}>{post.published.replaceAll('-','.')}</time></div>
    <h1>{post.headline}</h1>
    <div className="article-credit"><a href={url('about')}>{OPERATOR}</a>{updated&&<time dateTime={updated}>更新於 {updated.replaceAll('-','.')}</time>}</div>
    {lead}
   </div>
   {visual}
  </div>
  {children}
 </article>
}
