// Скрипт для проверки работы SvelteKit
import fs from 'fs';
import path from 'path';

console.log('Проверка структуры проекта...');

// Проверяем необходимые файлы
const requiredFiles = [
    'src/app.html',
    'src/app.css', 
    'src/routes/+page.svelte',
    'src/routes/+layout.svelte',
    'svelte.config.js',
    'vite.config.js',
    'package.json'
];

let allFilesExist = true;

for (const file of requiredFiles) {
    if (fs.existsSync(file)) {
        console.log(`✅ ${file}`);
    } else {
        console.log(`❌ ${file} - отсутствует`);
        allFilesExist = false;
    }
}

console.log('\nПроверка package.json scripts...');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const requiredScripts = ['dev', 'build', 'preview'];

for (const script of requiredScripts) {
    if (packageJson.scripts && packageJson.scripts[script]) {
        console.log(`✅ script: ${script}`);
    } else {
        console.log(`❌ script: ${script} - отсутствует`);
        allFilesExist = false;
    }
}

console.log('\nПроверка зависимостей...');
const requiredDeps = [
    '@sveltejs/kit',
    '@sveltejs/vite-plugin-svelte', 
    'svelte',
    'vite'
];

for (const dep of requiredDeps) {
    if (packageJson.dependencies?.[dep] || packageJson.devDependencies?.[dep]) {
        console.log(`✅ dependency: ${dep}`);
    } else {
        console.log(`❌ dependency: ${dep} - отсутствует`);
        allFilesExist = false;
    }
}

if (allFilesExist) {
    console.log('\n✅ Все необходимые файлы и зависимости присутствуют');
    console.log('\nДля диагностики попробуйте:');
    console.log('1. Открыть http://localhost:3000 в браузере');
    console.log('2. Проверить консоль браузера на ошибки');
    console.log('3. Проверить логи сервера');
} else {
    console.log('\n❌ Отсутствуют некоторые файлы или зависимости');
    console.log('Запустите: npm install для установки зависимостей');
}

console.log('\nТекущая директория:', process.cwd());