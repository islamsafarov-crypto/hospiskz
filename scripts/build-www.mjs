// Собирает папку www для приложения: та же страница, что на сайте, и запасная копия данных.
import { mkdirSync, copyFileSync } from 'node:fs';
mkdirSync('www', { recursive: true });
copyFileSync('index.html', 'www/index.html');
copyFileSync('data.json', 'www/data.json');
console.log('www готова');
