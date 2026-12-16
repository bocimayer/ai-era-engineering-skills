# Static site served by nginx; listens on $PORT (Cloud Run sets 8080).
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY public/ /usr/share/nginx/html/
ENV PORT=8080
EXPOSE 8080
