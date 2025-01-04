import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import StorageState from './context/storage/StorageState';
import { Provider } from 'react-redux';
import { store } from './store';


const root = ReactDOM.createRoot(document.getElementById('wrapper'));
root.render(
	<BrowserRouter>
	<Provider store={store}>
	<StorageState>
		{/* <React.StrictMode> */}
			<ToastContainer></ToastContainer>
			<App />
			</StorageState>
		{/* </React.StrictMode> */}
		</Provider>
	</BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();