# Генерация PDF из Markdown файлов

Этот скрипт генерирует PDF файлы из Markdown файлов CV с применением CSS стилей.

**Рекомендуемый путь:** правите Markdown/CSS, пушьте в `master` и забирайте PDF из коммита GitHub Actions
([workflow](../.github/workflows/convert-md-to-pdf.yml)). Локальная генерация даёт другие файлы:
на Windows Chrome встраивает Arial, на Ubuntu CI — Liberation Sans, плюс в PDF попадают дата и случайный порт.

## Требования

- Node.js (версия 18 или выше — этого требует `puppeteer`, зависимость `md-to-pdf`)
- npm (устанавливается вместе с Node.js)

## Установка

1. Установите зависимости:
```bash
npm install
```

## Использование

### Вариант 1: Использование shell скрипта (Linux/macOS/Git Bash)
```bash
chmod +x generate-pdf.sh
./generate-pdf.sh
```

### Вариант 2: Прямой запуск Node.js скрипта (любая платформа)
```bash
node generate-pdf.js
```

### Вариант 3: Использование npm скрипта
```bash
npm run generate
```

## Что делает скрипт

1. Проверяет наличие необходимых зависимостей
2. Генерирует PDF для английской версии CV (`Andrei_Punko_CV_(eng).md`)
3. Генерирует PDF для русской версии CV (`Andrei_Punko_CV_(rus).md`)
4. Применяет стили из файла `style.css`
5. Записывает PDF только после успешной генерации (прежние файлы не удаляются заранее)
   и завершается с ненулевым кодом выхода, если хотя бы одна версия не собралась

## Результат

Сгенерированные PDF файлы сохраняются в папке `pdf/`:
- `Andrei_Punko_CV_(eng).pdf`
- `Andrei_Punko_CV_(rus).pdf`
