import {hydrateRoot} from 'react-dom/client';
import {App} from './app';
import type {Page} from './site';

const container = document.getElementById('root')!;
hydrateRoot(container, <App topic={container.dataset.topic} page={container.dataset.page as Page}/>);
