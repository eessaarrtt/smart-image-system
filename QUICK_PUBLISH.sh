#!/bin/bash

# Скрипт для быстрой публикации на GitHub
# Использование: ./QUICK_PUBLISH.sh YOUR_GITHUB_USERNAME

if [ -z "$1" ]; then
    echo "❌ Ошибка: Укажите ваш GitHub username"
    echo "Использование: ./QUICK_PUBLISH.sh YOUR_GITHUB_USERNAME"
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME="smart-image-system"

echo "🚀 Начинаем публикацию на GitHub..."
echo ""

# Проверяем, инициализирован ли Git
if [ ! -d ".git" ]; then
    echo "📦 Инициализируем Git..."
    git init
    echo "✅ Git инициализирован"
fi

# Добавляем все файлы
echo "📝 Добавляем файлы..."
git add .
echo "✅ Файлы добавлены"

# Делаем коммит
echo "💾 Создаем коммит..."
git commit -m "Initial commit: Smart Image System v1.0.0" || echo "⚠️  Коммит уже существует или нет изменений"
echo "✅ Коммит создан"

# Проверяем, есть ли remote
if ! git remote | grep -q "origin"; then
    echo "🔗 Добавляем remote репозиторий..."
    git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
    echo "✅ Remote добавлен"
else
    echo "ℹ️  Remote уже настроен"
fi

# Переименовываем ветку в main
git branch -M main 2>/dev/null || echo "ℹ️  Ветка уже main"

echo ""
echo "📤 Отправляем на GitHub..."
echo "⚠️  Убедитесь, что репозиторий создан на GitHub:"
echo "   https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""
read -p "Нажмите Enter для продолжения или Ctrl+C для отмены..."

git push -u origin main

echo ""
echo "✅ Готово! Код отправлен на GitHub"
echo ""
echo "📋 Следующие шаги:"
echo "1. Перейдите на https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo "2. Создайте релиз (Releases → Create a new release)"
echo "3. Загрузите smart-image-system.zip как asset"
echo ""
echo "📖 Подробная инструкция: см. PUBLISH.md"
