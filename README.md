# Studio portfolio

Англоязычное портфолио независимого Roblox-разработчика для издателей и акселераторов. На главной короткое представление, общий Showreel, четыре проекта и предложение о партнёрстве, включая revenue share.

## Предпросмотр

Откройте [index.html](index.html) в браузере. На главной работает ShowReel: обложка каждого кадра видна сразу, видео загружается только после нажатия. Ролики в `assets/showreel/` перекодированы для веба (CRF 22, `faststart`) — примерно вдвое легче исходников без видимой потери качества. На странице [Dummy Mutants](projects/dummy-mutants.html) есть игровой трейлер, 3D-витрина и два концепт-ролика. Заголовок `Portfolio` временно заменяет имя разработчика или студии.

Если для встраиваемого видео нужен локальный HTTP-сервер, запустите из этой папки:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Откройте `http://127.0.0.1:8000/`. Страницы используют HTML и общий CSS. Переключение моделей витрины работает через небольшой скрипт.

## Рабочие документы

- [Master To-Do List](CONTENT_CHECKLIST.md) — этапы и список материалов для первого письма.
- [Project status](PROJECT_STATUS.md) — рабочие названия, подтверждённый контекст, исходники и открытые вопросы.
- [Showreel plan](SHOWREEL_PLAN.md) — монтаж, список кадров и предварительные раскадровки.

## Как наполнить сайт

- Главная — `index.html`. Название в шапке меняется на всех пяти страницах, контакты хранятся на главной.
- Страницы проектов — `projects/`. Страница Scooter Life находится по пути `projects/scooter-life.html`.
- Обложки и кадры — `assets/название-проекта/`. Постер общего ролика — `assets/shared/`. Используйте WebP или AVIF, размеры изображения в разметке и содержательный `alt`. Для галереи включайте `loading="lazy"`.
- Для кадра замените блок `media media--placeholder` на элемент `img` внутри `media`. На главной путь начинается с `assets/`, внутри `projects/` — с `../assets/`.
- Большие видео можно загрузить на YouTube с доступом по ссылке и вставить `iframe` с `title` внутри `media`. Сохраните пропорции 16:9, включите полноэкранный режим и используйте загрузку без автовоспроизведения.
- Каждый кадр из игры сохраняйте с источником. Для постановочных кадров используйте явные подписи `Concept cinematic`, `Customization concept` или `Prototype animation` в самом ролике и подписи к медиа на сайте.

## Публикация на GitHub Pages

1. Загрузите в репозиторий `index.html`, `404.html`, `.nojekyll`, `projects/`, `styles/`, `scripts/` и `assets/` (включая `assets/showreel/`). Все пути относительные, сайт работает и из корня домена, и из подпапки. Рабочие документы (`CONTENT_CHECKLIST.md`, `PROJECT_STATUS.md`, `SHOWREEL_PLAN.md`, `README.md`) можно не публиковать — они нигде не связаны ссылками.
2. В публичном репозитории разместите файлы сайта на верхнем уровне ветки `main`. В настройках `Pages` выберите `Deploy from a branch`, `main` и `/(root)`. [Настройка источника GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Файл `.nojekyll` уже есть — он отключает обработку Jekyll, чтобы папки с медиа не были пропущены. `404.html` — копия главной, чтобы прямой переход на несуществующую страницу не давал голую ошибку.
4. Проверьте опубликованные страницы, контакты, видео и ссылку на Roblox с телефона. Добавьте публичный адрес в подготовленные письма.

## Короткое позиционирование для письма

> I’m an independent Roblox developer with a released mutation tycoon and a portfolio spanning scooter freeride, multiplayer social stealth and co-op survival horror. I’m looking for a long-term publishing partner to fund player acquisition and help scale my games on a revenue-share basis.
