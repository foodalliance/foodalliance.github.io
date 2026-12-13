import type {MouseEvent,RefObject} from 'react';
export type ActionProps={
   showForm:(event:MouseEvent<HTMLAnchorElement>)=>void;
   proof:()=>void;
   actionBar:RefObject<HTMLDivElement|null>;
};
