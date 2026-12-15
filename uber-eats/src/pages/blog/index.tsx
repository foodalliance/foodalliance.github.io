import {ArrowRight} from 'lucide-react';
import {articles,columns,columnTopics,liveTopics,image,url} from '../../site';

export default function Blog(){
 return <div className="wrap journal">
  <div className="crumb"><a href={url('home')}>申辦首頁</a>／ 商家專欄</div>
  <div className="journal-top">
   <div><h1>餐飲商家專欄</h1><p>從開店申辦到尖峰出餐，按店裡遇到的問題找做法。</p></div>
   <div role="navigation" aria-label="專欄分類">{liveTopics.map(t=><a key={t} href={'#'+t}>{columnTopics[t]}</a>)}</div>
  </div>
  {liveTopics.map(topic=><section id={topic} key={topic}>
   <h2>{columnTopics[topic]}</h2>
   {columns.filter(key=>articles[key].topic===topic).map(key=>{
    const article=articles[key];
    return <a className="story" href={url(key)} key={key}>
     <img loading={key===columns[0]?'eager':'lazy'} src={image(article.cover)} width={article.width} height={article.height} alt=""/>
     <div><time dateTime={article.published}>{article.published.replaceAll('-','.')}</time>
      <h3>{article.headline}</h3><p>{article.description}</p>
      <span>閱讀全文 <ArrowRight size={19}/></span></div>
    </a>
   })}
  </section>)}
 </div>
}
