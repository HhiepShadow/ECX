FROM node:22-bookworm-slim AS build

WORKDIR /workspace

ENV CI=true

RUN npm i -g yarn@1.22.22

COPY package.json yarn.lock nx.json tsconfig.base.json ./
COPY eslint.config.mjs jest.preset.js jest.config.ts ./
COPY apps ./apps
COPY libs ./libs

RUN yarn install --frozen-lockfile

RUN npx prisma generate --schema apps/product-service/prisma/schema.prisma

RUN yarn nx build product-service --configuration=production --skip-nx-cache


FROM node:22-bookworm-slim AS runtime

WORKDIR /app

ENV NODE_ENV=production

RUN npm i -g yarn@1.22.22

COPY --from=build /workspace/dist/apps/product-service/ ./

RUN yarn install --production --frozen-lockfile

EXPOSE 3000

CMD ["node", "main.js"]
