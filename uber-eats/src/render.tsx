import {renderToString} from 'react-dom/server';
import {App} from './app';
export * from './site';
import type {Page} from './site';

export function render(page:Page){
 return renderToString(<App page={page}/>);
}
