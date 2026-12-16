import {renderToString} from 'react-dom/server';
import {App} from './app';
export {menuTopics} from './pages/menu-editing';
export * from './site';
import type {Page} from './site';

export function render(page:Page,topic?:string){
 return renderToString(<App page={page} topic={topic}/>);
}
