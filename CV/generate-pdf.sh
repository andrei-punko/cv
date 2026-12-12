#!/bin/sh

# Платформенно независимый скрипт для генерации PDF из Markdown файлов
# Использует Node.js скрипт generate-pdf.js

# Переходим в каталог скрипта, чтобы пути не зависели от текущего каталога
cd "$(dirname "$0")" || exit 1

# Проверяем наличие Node.js
if ! command -v node > /dev/null 2>&1; then
    echo "Ошибка: Node.js не установлен!"
    echo "Установите Node.js: https://nodejs.org/"
    exit 1
fi

# Проверяем наличие npm
if ! command -v npm > /dev/null 2>&1; then
    echo "Ошибка: npm не установлен!"
    echo "Установите npm вместе с Node.js: https://nodejs.org/"
    exit 1
fi

# Проверяем наличие node_modules
if [ ! -d "node_modules" ]; then
    echo "Установка зависимостей..."
    npm install || exit 1
fi

# Запускаем Node.js скрипт
node generate-pdf.js
