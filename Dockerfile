FROM node:20 AS buildContainer
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps
COPY . /app

ENV NODE_OPTIONS=--max-old-space-size=2048
ENV NG_BUILD_MAX_WORKERS=1
# Correct syntax for Angular build with base href

RUN npm run build:ssr

FROM node:20-alpine

WORKDIR /app
COPY --from=buildContainer /app/package.json /app/package-lock.json ./

ENV NODE_OPTIONS=--max-old-space-size=16384
ENV NODE_ENV=production
RUN npm ci --omit=dev --legacy-peer-deps
RUN npm install pm2@latest -g

COPY --from=buildContainer /app/dist /app/dist

EXPOSE 4000

# Simple pm2 command - base href is already baked into the build
CMD ["pm2-runtime", "dist/server/main.js"]
