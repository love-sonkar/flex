import React from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './styles/index.css';
import Routes from './Routes';

createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<RouterProvider router={Routes} />
	</React.StrictMode>,
);
