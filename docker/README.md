# Docker · Network Builder + INCY Tool

Один контейнер обслуживает обе веб-версии, страницу установки, значки PWA и копии профилей из выбранного выпуска. Nginx раздаёт файлы, обработка данных происходит в браузере. Настройки остаются в профиле браузера. Для внешних подписок по-прежнему нужен интернет и разрешение сайта на запросы из браузера.

## Запуск из исходников

Установите Docker с поддержкой Linux-контейнеров и Compose. Из корня репозитория или распакованного архива Network-Builder-v17.14.zip выполните команду.

~~~sh
docker compose up -d --build --wait
~~~

- [Network Builder](http://localhost:8080/)
- [INCY Tool](http://localhost:8080/INCY_Tool.html)
- [Установка профилей](http://localhost:8080/install.html?lang=ru)
- [Состояние сервера](http://localhost:8080/healthz)

Порт по умолчанию доступен только на этом компьютере. Если 8080 занят, добавьте строку WEB_PORT=8090 в файл .env рядом с compose.yaml и повторите запуск. Для PWA используйте localhost или HTTPS. Для обновления распакуйте свежий выпуск и запустите ту же команду в каталоге проекта. Параметры подписей Android для Docker не нужны.

~~~sh
docker compose ps
docker compose logs --tail 50 web
docker compose down
~~~

## Запуск готового образа без сборки

Скачайте архив для своей архитектуры из Releases. Для ПК Intel или AMD используйте amd64, для Apple Silicon или 64-битного ARM используйте arm64. В примере замените v17.14 и amd64 на версию и архитектуру скачанного файла.

~~~sh
docker load -i flclash-converter-v17.14-linux-amd64.tar.gz
docker run -d --name flclash-web --restart unless-stopped --read-only --tmpfs /tmp:size=16m,mode=1777 --cap-drop ALL --security-opt no-new-privileges -p 127.0.0.1:8080:8080 flclash-converter:v17.14
~~~

Для остановки используйте docker stop flclash-web, для запуска уже созданного контейнера используйте docker start flclash-web. Два варианта запуска одновременно на одном порту использовать нельзя.

Временные образы из проверки PR используют тег preview. Сначала распакуйте ZIP из GitHub Actions. Для проверки запущенного Compose можно выполнить python docker/test.py.

В состав входит js-yaml 4.1.1 под лицензией MIT. Текст лицензии находится в docker/js-yaml.LICENSE. Генератор QR берётся из install.html.
