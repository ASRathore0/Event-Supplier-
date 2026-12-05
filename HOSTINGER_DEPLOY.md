# Deploying Asha Events India from GitHub to Hostinger

Everything is pre-configured (`public/.htaccess`, `npm run build`, and `.github/workflows/deploy-hostinger.yml`).

---

## Easiest Method 1: Automatic GitHub -> Hostinger Upload (Works on ALL Hostinger Plans)

Every time you push code to GitHub `main`, GitHub builds the website and uploads the `dist/` folder directly to your Hostinger domain automatically.

### Step 1: Get FTP Details from Hostinger hPanel
1. Log in to **Hostinger hPanel** -> open your website (**Manage**).
2. In the left sidebar, go to **Files -> FTP Accounts**.
3. Copy these 3 values:
   - **FTP IP / Hostname** (example: `ftp.yourdomain.com` or `185.xxx.xxx.xxx`)
   - **FTP Username** (example: `u123456789` or `u123456789.yourdomain.com`)
   - **FTP Password** (reset/set a password if needed)
   - Note the **Directory** shown on that FTP account (usually `public_html` — if the FTP account points directly to `public_html`, leave `HOSTINGER_FTP_DIR` unset; if it points to the root above `public_html`, add a GitHub Variable `HOSTINGER_FTP_DIR` = `./public_html/`).

### Step 2: Add those 3 Secrets to GitHub
1. Open your GitHub repository: `https://github.com/ASRathore0/Event-Supplier-`
2. Go to **Settings -> Secrets and variables -> Actions**.
3. Click **New repository secret** and add these 3 secrets:
   - `FTP_SERVER` = your Hostinger FTP Hostname / IP
   - `FTP_USERNAME` = your Hostinger FTP Username
   - `FTP_PASSWORD` = your Hostinger FTP Password

### Step 3: Trigger Deployment
- Open **Actions** tab on GitHub -> **Build and Deploy to Hostinger** -> **Run workflow** (or just push any commit to `main`).
- Within ~1 minute your live website will be updated on Hostinger!

---

## Easiest Method 2: Hostinger Direct GitHub Integration (If Available on Your Plan)

If your Hostinger hPanel shows **Websites -> Add Website -> Node.js / Vite / Import from GitHub**:
1. Connect your GitHub account and select `ASRathore0/Event-Supplier-` (`main` branch).
2. Set:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Click **Deploy**.
