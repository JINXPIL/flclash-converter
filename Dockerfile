FROM python:3.13-alpine AS web
WORKDIR /src
COPY index.html install.html INCY_Tool.html sw.js ./
COPY docker/web.py docker/yaml.js docker/js-yaml.LICENSE docker/
RUN python docker/web.py

FROM nginx:stable-alpine
LABEL org.opencontainers.image.source="https://github.com/JINXPIL/flclash-converter"
COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY --from=web /src/site/ /site/
COPY pwa/*.webmanifest pwa/*.png /site/pwa/
COPY HAPP/DEFAULT.json HAPP/HAPP_INSTALL.DEEPLINK /site/HAPP/
COPY INCY/DEFAULT.json INCY/INCY_INSTALL.DEEPLINK /site/INCY/
COPY Throne/Throne_INSTALL.DEEPLINK /site/Throne/
COPY MIHOMO/routing.yaml MIHOMO/ULTIMATE.yml /site/MIHOMO/
USER nginx
EXPOSE 8080
HEALTHCHECK --interval=20s --timeout=3s --start-period=3s --retries=3 CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
ENTRYPOINT ["nginx", "-g", "daemon off;"]
