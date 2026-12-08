import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import { TranslationProvider } from '@/i18n/TranslationProvider';

ReactDOM.createRoot(document.getElementById('root')).render(
	<TranslationProvider>
		<App />
	</TranslationProvider>
);
