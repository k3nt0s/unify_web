# Unify eSports

## Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher
- Git

## Installation

```bash
git clone https://github.com/k3nt0s/unify_web.git
cd unify_web
npm install
cd server
npm install
cd ..
npx playwright install --with-deps chromium
```

## Run Locally (Development)

Terminal 1 — backend:

```bash
cd server
node index.js
```

Terminal 2 — frontend:

```bash
npm run dev
```

Open http://localhost:5173

## Run in Production

```bash
npm run build
cd server
node index.js
```

Open http://localhost:3001

## Deploy on Ubuntu Server

```bash
sudo apt install -y nodejs npm
sudo npm install -g pm2

cd /var/www/unify_web
npm install
cd server && npm install && cd ..
npx playwright install --with-deps chromium
npm run build

pm2 start server/index.js --name unify-api
pm2 save
pm2 startup
```

### Nginx config

```nginx
server {
    listen 80;
    server_name unify.js.org;

    root /var/www/unify_web/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/unify /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx
```

### HTTPS (optional)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d unify.js.org
```
