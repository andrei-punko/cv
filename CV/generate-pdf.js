#!/usr/bin/env node

/**
 * Локальная генерация PDF из Markdown файлов
 * Требуется: Node.js и установленные зависимости (npm install)
 */

const fs = require('fs');
const path = require('path');

// Проверяем наличие необходимых пакетов
function checkDependencies() {
    try {
        require.resolve('md-to-pdf');
    } catch (e) {
        console.error('Ошибка: пакет md-to-pdf не установлен!');
        console.error('Установите зависимости: npm install');
        process.exit(1);
    }
}

// Функция генерации PDF
async function generatePDF(mdFile, pdfFile, cssFile) {
    const mdToPdfModule = require('md-to-pdf');
    // Пробуем разные способы получения функции
    const mdToPdf = mdToPdfModule.mdToPdf || mdToPdfModule.default || mdToPdfModule;
    
    if (typeof mdToPdf !== 'function') {
        console.error('Доступные ключи модуля:', Object.keys(mdToPdfModule));
        throw new Error('mdToPdf не является функцией. Проверьте установку пакета md-to-pdf.');
    }
    
    // Пути считаем относительно каталога скрипта, а не текущего каталога
    const mdPath = path.resolve(__dirname, mdFile);
    const cssPath = path.resolve(__dirname, cssFile);
    
    if (!fs.existsSync(mdPath)) {
        throw new Error(`Файл не найден: ${mdPath}`);
    }
    
    if (!fs.existsSync(cssPath)) {
        throw new Error(`CSS файл не найден: ${cssPath}`);
    }
    
    const pdf = await mdToPdf(
        { path: mdPath },
        {
            pdf_options: {
                format: 'A4',
                margin: {
                    top: '0.6cm',
                    right: '2.2cm',
                    bottom: '0.6cm',
                    left: '2.2cm'
                }
            },
            stylesheet: cssPath,
            body_class: 'markdown-body',
            launch_options: {
                args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
            }
        }
    );
    
    if (!pdf || !pdf.content || pdf.content.length === 0) {
        throw new Error(`md-to-pdf вернул пустой результат для файла ${mdFile}`);
    }

    // Пишем PDF только после успешной генерации, чтобы не потерять предыдущую версию
    fs.writeFileSync(pdfFile, pdf.content);
    return true;
}

// Основная функция
async function main() {
    checkDependencies();

    const pdfDir = path.join(__dirname, 'pdf');

    // Создаем папку pdf, если её нет
    fs.mkdirSync(pdfDir, { recursive: true });

    const versions = [
        { label: 'английской версии', md: 'Andrei_Punko_CV_(eng).md', pdf: 'Andrei_Punko_CV_(eng).pdf' },
        { label: 'русской версии', md: 'Andrei_Punko_CV_(rus).md', pdf: 'Andrei_Punko_CV_(rus).pdf' }
    ];

    let failed = 0;

    for (const version of versions) {
        console.log(`Генерация PDF для ${version.label} CV...`);
        try {
            await generatePDF(version.md, path.join(pdfDir, version.pdf), 'style.css');
            console.log(`✓ PDF для ${version.label} создан`);
        } catch (error) {
            failed++;
            console.error(`Ошибка при создании PDF для ${version.label}: ${error.message}`);
        }
    }

    if (failed > 0) {
        // Ненулевой код выхода, чтобы CI и пользователь увидели ошибку
        console.error(`\nГенерация PDF завершена с ошибками: ${failed} из ${versions.length}`);
        process.exitCode = 1;
        return;
    }

    console.log('\nГенерация PDF завершена!');
}

// Запускаем скрипт
main().catch(error => {
    console.error('Критическая ошибка:', error);
    process.exit(1);
});
