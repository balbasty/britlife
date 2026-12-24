import './boot'; // first: deals with a reply from Google before anything reads the address
import './lib/install'; // early: the browser offers its install prompt once, soon after the page opens
import '@fontsource/young-serif/latin.css';
import '@fontsource/young-serif/latin-ext.css';
import '@fontsource-variable/cabin/wght.css';
import './styles.css';
import { render } from 'preact';
import { App } from './app';
import { startOffline } from './lib/offline';
import { resume } from './lib/sync';
import { startUpdates } from './lib/update';

render(<App />, document.getElementById('app')!);
resume();
startOffline();
startUpdates();
