import { createRoot } from 'react-dom/client';
import { createElement } from 'react';
import './index.css';

const element = createElement(
  'h3',
  { className: 'title' },
  '"Менять ничего не рекомендую, хрупкий баланс ошибок, компенсирующих друг друга, заставляет программу работать." \u00A9'
);

createRoot(document.getElementById('root')).render(element);
