# Моё первое приложение — React Native + Expo

## 1. Создание проекта

Установи Node.js с официального сайта: https://nodejs.org/

Открой CMD и выполни:

```bash
node -v
npx create-expo-app@latest MyApp
cd MyApp
```

Скопируй файл `App.js` из этого набора в папку `MyApp`, заменив существующий `App.js`.

## 2. Запуск

В папке проекта выполни:

```bash
npx expo start
```

Появится QR-код. Установи Expo Go на телефон из Google Play или App Store, подключи телефон и компьютер к одной сети Wi-Fi и отсканируй QR-код.

Если локальное подключение не работает, останови сервер и попробуй:

```bash
npx expo start --tunnel
```

## 3. Документация

Для выполнения первого пункта задания изучи:

- Getting Started: https://docs.expo.dev/get-started/introduction/
- Tutorial: https://docs.expo.dev/tutorial/introduction/
- React Native Components: https://reactnative.dev/docs/components-and-apis

Краткие заметки:
- Компонент — часть интерфейса, например `View` или `Text`.
- `StyleSheet` — описание внешнего вида компонентов.
- `App.js` — основной компонент приложения в этом стартовом проекте.
- Expo Go позволяет запускать проект на телефоне без отдельной сборки APK.

## 4. Скриншоты для сдачи

Сделай самостоятельно два скриншота:
1. Окно CMD/терминала, где виден успешный запуск `npx expo start` и QR-код.
2. Экран телефона с открытым приложением в Expo Go.

Сохрани их в папку `screenshots` в корне проекта, например:
- `screenshots/terminal.png`
- `screenshots/app.png`

Не используй нарисованные или чужие скриншоты: преподавателю нужны реальные результаты запуска.

## 5. Что отправить

Загрузи весь проект `MyApp` вместе с папкой `screenshots` в GitHub и отправь ссылку на репозиторий.
