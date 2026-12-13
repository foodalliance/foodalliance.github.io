import type {ReactNode} from 'react';
import {LineLink} from './contact';
import {image} from '../site';
import type {ActionProps} from './types';
export function Intro({title,lead,cover,alt,cta,actions,children}:{title:string;lead:string;cover:string;alt:string;cta:string;actions:ActionProps;children?:ReactNode}){
 return <section className="wrap page-intro">
   <div><h1>{title}</h1><p>{lead}</p>
    <div className="learn-actions" ref={actions.actionBar}><LineLink>{cta}</LineLink>{children}</div>
   </div>
   <img alt={alt} src={image(cover)} fetchPriority="high" width="640" height="410"/>
 </section>
}
