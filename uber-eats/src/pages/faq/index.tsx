import type {ActionProps} from '../../shared/types';
import {Questions} from '../../shared/questions';
import {Intro} from '../../shared/intro';
import {ArrowUpRight} from 'lucide-react';
import {pages,guidePosts,articles,image,url} from '../../site';

export default function FAQ(actions:ActionProps){
 return <>
  <Intro actions={actions} title="商家常見問題" lead="想知道費用怎麼算、設備要不要買，或確認申請進度？已經送件的店家，傳店名和地區給專員就好，免重複申請。" cover={pages.faq.cover} alt="街邊咖啡小店" cta="用 LINE 問專員">
    <a href="#progress" className="text-link">已送件查進度</a>
    <a href="#support" className="text-link">商家客服</a>
    <a href="#articles" className="text-link">操作問題排解</a>
  </Intro>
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
