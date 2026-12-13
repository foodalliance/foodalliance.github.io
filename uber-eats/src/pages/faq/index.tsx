import type {ActionProps} from '../../shared/types';
import {Questions} from '../../shared/questions';
import {Intro} from '../../shared/intro';
import {pages} from '../../site';

export default function FAQ(actions:ActionProps){
 return <>
  <Intro actions={actions} title="商家申辦常見問題" lead="想知道費用怎麼算、設備要不要買，或確認申請進度？已經送件的店家，傳店名和地區給專員就好，免重複申請。" cover={pages.faq.cover} alt="街邊咖啡小店" cta="用 LINE 問專員">
    <a href="#faq" className="text-link">看問題與解答</a>
  </Intro>
  <div className="faq-page"><Questions showForm={actions.showForm}/></div>
 </>
}
