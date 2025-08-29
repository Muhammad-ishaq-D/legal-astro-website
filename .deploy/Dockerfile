# Use official node image as base
FROM node:22-alpine

# Set environment variables to tell Puppeteer to use the system-installed Chromium
# and to not download its own version during pnpm install.
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Install Chromium and its necessary dependencies for Alpine Linux
# This is the key step to fix the error
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont \
    json-glib

# Set working directory
WORKDIR /usr/src/astro-app

# Copy package.json and pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# Install pnpm globally
RUN npm install -g pnpm

# Install dependencies (Puppeteer will now skip its browser download)
RUN pnpm install

# Copy project files (after dependencies are installed)
COPY . .

# Build the Astro website
# Now astro build will find the Chromium browser it needs
RUN /usr/src/astro-app/node_modules/.bin/astro build
RUN /usr/src/astro-app/node_modules/.bin/astro preferences disable devToolbar

# Expose port 4321 (default for Astro)
EXPOSE 4321

# Start the Astro server
CMD ["pnpm", "run", "preview", "--host", "0.0.0.0", "--allowed-hosts", "l-site.devserv1.site,legalweave.com,notiv.io,legwe.bitsdev.bid,lexend.bitsdev.bid,www.legalweave.com"]