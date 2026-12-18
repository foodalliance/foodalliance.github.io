import type {ActionProps} from '../../shared/types';
import {Questions} from '../../shared/questions';

import {ArrowUpRight} from 'lucide-react';
import {guidePosts,articles,image,url} from '../../site';

export default function FAQ(actions:ActionProps){
 return <>
  <div className="wrap faq-top" ref={actions.actionBar}>
   <h1>商家常見問題</h1>
   <div><a href={url('applicationTime')}>申請進度說明</a><a href={url('merchantHelp')}>找商家客服</a><a href="#articles">操作問題排解</a></div>
  </div>
  <div className="faq-page"><Questions showForm={actions.showForm}/></div>
  <section className="wrap short-index" id="articles" aria-labelledby="articles-title">
   <h2 id="articles-title">操作問題排解</h2>
   {guidePosts.slice(0,4).map(key=>{
    const post=articles[key];
    return <a key={key} href={url(key)}>
     <img src={image(post.cover)} width="1200" height="630" loading="lazy" alt=""/>
     <div><p>{post.category}<time dateTime={post.published}>{post.published.replaceAll('-','.')}</time></p>
      <h3>{post.headline}</h3></div>
     <ArrowUpRight size={26} aria-hidden="true"/>
    </a>
   })}
   <div><a className="text-link" href={url('guides','trouble')}>查看其他操作問題</a></div>
  </section>
 </>
}
