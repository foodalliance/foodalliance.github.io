import type {ReactNode} from 'react';
import {LineLink} from './contact';
import {image} from '../site';
import type {ActionProps} from './types';
export function Intro({title,lead,cover,alt,cta,actions,children,intent}:{title:ReactNode;lead:ReactNode;cover:string;alt:string;cta:string;intent?:"photos"|"signup"|"consult";actions:ActionProps;children?:ReactNode}){
 return <section className="wrap page-intro">
   <div><h1>{title}</h1><p>{lead}</p>
    <div className="learn-actions" ref={actions.actionBar}><LineLink intent={intent}>{cta}</LineLink>{children}</div>
   </div>
   <img alt={alt} src={image(cover)} fetchPriority="high" width="640" height="410"/>
 </section>
}
