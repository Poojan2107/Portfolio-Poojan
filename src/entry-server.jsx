// Build-time render of the page (see scripts/prerender.mjs). Not shipped to the browser.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { PERSONAL_DETAILS, ABOUT, EXPERIENCE, EDUCATION, CASE_STUDIES, CAPABILITIES, COMMUNITY, SHIPPED_SITES } from './constants';

export const render = () => renderToString(<App />);
export const content = { PERSONAL_DETAILS, ABOUT, EXPERIENCE, EDUCATION, CASE_STUDIES, CAPABILITIES, COMMUNITY, SHIPPED_SITES };
