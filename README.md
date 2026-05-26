# Island Wellness TCI

**IslandWellnessTCI.com** — Premium wellness marketplace for Turks & Caicos Islands.

> "Your Island. Your Wellness. On Demand."

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Custom Design Tokens
- **Components**: shadcn/ui + Radix UI
- **Animations**: Framer Motion
- **i18n**: next-intl (EN, ES, FR)
- **Backend**: GoHighLevel (all bookings, CRM, payments, chatbot, voice AI)
- **Hosting**: Hostinger VPS

---

## Local Development

```bash
# 1. Clone the repo
git clone https://github.com/your-username/island-wellness-tci.git
cd island-wellness-tci

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# 4. Run development server
npm run dev

# 5. Open http://localhost:3000
```

---

## GoHighLevel Setup

### Step 1: Get Your GHL Credentials

1. Log into your GHL Agency account
2. Go to **Settings > Locations** and select your sub-account
3. Note your **Location ID**

### Step 2: Create Calendars

For each business (Wayfarer Yoga, YL Wellness, Surfside):
1. Go to **Calendars > New Calendar**
2. Configure availability and services
3. Go to **Share/Embed** and copy the iframe code
4. Paste into the placeholder in each business detail page (`app/[locale]/services/[slug]/page.tsx`)

### Step 3: Set Up Chatbot

1. Go to **Sites > Chat Widget**
2. Configure your chatbot
3. Click **Get Code**
4. Paste the script into `components/layout/GHLWidgets.tsx`

### Step 4: Create Forms

Create three forms in GHL (**Sites > Forms**):
- **Newsletter Signup** → paste into `components/home/NewsletterSection.tsx`
- **Contact Form** → paste into `app/[locale]/contact/page.tsx`
- **Partner Application** → paste into `app/[locale]/partner/page.tsx`

### Step 5: WestIndies Skincraft Store

1. Go to **Payments > Products**
2. Create your skincare products
3. Copy the checkout URLs
4. Update `NEXT_PUBLIC_GHL_STORE_URL` in `.env.local`
5. Replace Buy Now buttons in `app/[locale]/products/[slug]/page.tsx`

---

## Hostinger VPS Deployment

### Prerequisites

- Hostinger KVM 1 VPS or higher (recommended: KVM 2)
- Domain: IslandWellnessTCI.com
- SSH access

### Step 1: Initial Server Setup

```bash
# SSH into your Hostinger VPS
ssh root@YOUR_VPS_IP

# Update system
apt update && apt upgrade -y

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Verify installation
node --version  # should be v20.x.x
npm --version

# Install PM2 globally
npm install -g pm2

# Install Nginx
apt install nginx -y
```

### Step 2: Install & Configure Nginx

```bash
# Create Nginx config
nano /etc/nginx/sites-available/island-wellness-tci
```

Paste this Nginx configuration:

```nginx
server {
    listen 80;
    server_name islandwellnesstci.com www.islandwellnesstci.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }
}
```

```bash
# Enable the site
ln -s /etc/nginx/sites-available/island-wellness-tci /etc/nginx/sites-enabled/
nginx -t  # Test config
systemctl restart nginx
```

### Step 3: Deploy the App

```bash
# Create app directory
mkdir -p /var/www/island-wellness-tci
cd /var/www/island-wellness-tci

# Clone your repository
git clone https://github.com/your-username/island-wellness-tci.git .

# Copy environment variables
cp .env.example .env.local
nano .env.local  # Fill in real values

# Install dependencies
npm ci

# Build the application
npm run build

# Create PM2 log directory
mkdir -p /var/log/pm2
```

### Step 4: Start with PM2

```bash
# Start the app with PM2
pm2 start ecosystem.config.js

# Save PM2 process list (auto-restart on reboot)
pm2 save
pm2 startup  # Follow the output instructions

# Check status
pm2 status
pm2 logs island-wellness-tci
```

### Step 5: SSL Certificate (HTTPS)

```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get SSL certificate
certbot --nginx -d islandwellnesstci.com -d www.islandwellnesstci.com

# Certbot auto-renews, but verify the timer
systemctl status certbot.timer
```

### Step 6: DNS Configuration

In your domain registrar (or Hostinger):
1. Point **A record** for `@` → Your VPS IP
2. Point **A record** for `www` → Your VPS IP
3. Wait for DNS propagation (up to 24h)

---

## Deployment Updates

When you push new code:

```bash
cd /var/www/island-wellness-tci
git pull origin main
npm ci
npm run build
pm2 restart island-wellness-tci
```

---

## Project Structure

```
island-wellness-tci/
├── app/
│   ├── [locale]/          # All pages (EN/ES/FR)
│   │   ├── page.tsx       # Home
│   │   ├── services/      # Services marketplace
│   │   ├── products/      # WestIndies Skincraft store
│   │   ├── book/          # Booking page
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact page
│   │   └── partner/       # Partner application
│   ├── sitemap.ts         # XML sitemap
│   └── robots.ts          # Robots.txt
├── components/
│   ├── layout/            # Header, Footer, GHL widgets
│   ├── home/              # Home page sections
│   ├── services/          # Service cards
│   ├── products/          # Product cards
│   └── ui/                # Shared UI components
├── lib/
│   ├── data.ts            # Business/product/testimonial data
│   └── utils.ts           # Utility functions
├── messages/              # i18n translations (en/es/fr)
├── public/                # Static assets
├── ecosystem.config.js    # PM2 config
├── next.config.js         # Next.js config
└── .env.example           # Environment variables template
```

---

## GHL Embed Locations Quick Reference

| Location | File | Placeholder Label |
|----------|------|-------------------|
| Chat Widget | `components/layout/GHLWidgets.tsx` | `GHL CHATBOT EMBED` |
| Voice AI | `components/layout/GHLWidgets.tsx` | `GHL VOICE AI EMBED` |
| Newsletter Form | `components/home/NewsletterSection.tsx` | `GHL NEWSLETTER FORM EMBED` |
| Contact Form | `app/[locale]/contact/page.tsx` | `GHL CONTACT FORM EMBED` |
| Partner Form | `app/[locale]/partner/page.tsx` | `GHL PARTNER APPLICATION FORM EMBED` |
| Wayfarer Yoga Calendar | `app/[locale]/services/[slug]/page.tsx` | `GHL CALENDAR EMBED` |
| YL Wellness Calendar | `app/[locale]/services/[slug]/page.tsx` | `GHL CALENDAR EMBED` |
| Surfside Calendar | `app/[locale]/services/[slug]/page.tsx` | `GHL CALENDAR EMBED` |
| Book Page Calendars | `app/[locale]/book/page.tsx` | `GHL CALENDAR EMBED` |
| Store/Products | `app/[locale]/products/[slug]/page.tsx` | `GHL BUY BUTTON / CHECKOUT EMBED` |

---

## Support

For technical issues or questions about the setup, refer to:
- [Next.js Docs](https://nextjs.org/docs)
- [GoHighLevel Support](https://help.gohighlevel.com)
- [next-intl Docs](https://next-intl-docs.vercel.app)
