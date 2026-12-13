import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Blog from './Blog.jsx';
import './styles.css';

const root = document.getElementById('root');
const Page = root.dataset.page === 'blog' ? Blog : App;

createRoot(root).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
