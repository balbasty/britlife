import './boot'; // first: deals with a reply from Google before anything reads the address
import '@fontsource/young-serif/latin.css';
import '@fontsource/young-serif/latin-ext.css';
import '@fontsource-variable/cabin/wght.css';
import './styles.css';
import { render } from 'preact';
import { App } from './app';
import { resume } from './lib/sync';

render(<App />, document.getElementById('app')!);
resume();
if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => { /* the app works without it */ }); });
