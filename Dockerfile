# 1. Base image
FROM node:20-alpine

# 2. Çalışma dizini
WORKDIR /app

# 3. package.json ve package-lock.json kopyala
COPY package*.json ./

# 4. Bağımlılıkları yükle
RUN npm install

# 5. Uygulama dosyalarını kopyala
COPY . .

# 6. Build işlemi (Nuxt üretim modunda)
RUN npm run build

# 7. Port
EXPOSE 3000

# 8. Başlatma komutu
CMD ["npm", "run", "preview"]
