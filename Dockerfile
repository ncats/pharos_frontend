# syntax=docker/dockerfile:1

# scan build context and all stages so the SBOM covers build-time deps too
ARG BUILDKIT_SBOM_SCAN_CONTEXT=true
ARG BUILDKIT_SBOM_SCAN_STAGE=true

FROM node:24.22.1 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps
COPY . /app

ENV NODE_OPTIONS=--max-old-space-size=2048
ENV NG_BUILD_MAX_WORKERS=1
# Build browser and server bundles for runtime SSR without prerendering routes.
RUN ./node_modules/.bin/ng build pharos --configuration production \
    && ./node_modules/.bin/ng run pharos:server:production

FROM node:24.22.1-alpine

WORKDIR /app
COPY --from=build /app/package.json /app/package-lock.json ./

ENV NODE_OPTIONS=--max-old-space-size=16384
ENV NODE_ENV=production
RUN npm ci --omit=dev --legacy-peer-deps
RUN npm install pm2@latest -g

COPY --from=build /app/dist /app/dist

EXPOSE 4000

# Simple pm2 command - base href is already baked into the build
CMD ["pm2-runtime", "dist/server/main.js"]
