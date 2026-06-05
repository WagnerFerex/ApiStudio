import { initSidebar } from './ui/sidebar.js';
import { initUrlBar } from './ui/url-bar.js';
import { initRequestConfig } from './ui/request-config.js';
import { initResponse } from './ui/response.js';

document.addEventListener('DOMContentLoaded', () => {
    initUrlBar();
    initRequestConfig();
    initResponse();
    initSidebar();
});
