# Secure Worker -- Cloudflare Tunnel, Access, and R2 Example

This project implements a **Cloudflare Worker secured with Cloudflare
Access**, deployed using **Wrangler**, and integrated with **Cloudflare
Tunnel** and **R2 object storage**.

The Worker returns authenticated identity information and serves country
flags stored in a private R2 bucket.

------------------------------------------------------------------------

# Architecture

    Browser
       │
       │ HTTPS
       ▼
    Cloudflare Edge
       │
       ├── Worker (/secure*)
       │      │
       │      ├── Cloudflare Access authentication
       │      └── R2 (private flag storage)
       │
       └── Cloudflare Tunnel
              │
              ▼
           cloudflared
              │
              ▼
       Origin server (Python HTTPS)

------------------------------------------------------------------------

# Features

-   Secure endpoint using **Cloudflare Access**
-   Worker deployed using **Wrangler CLI**
-   Identity extracted from Access headers
-   Country detection using Cloudflare request metadata
-   Country flags served from **private R2 bucket**
-   Integrated with **Cloudflare Tunnel**

------------------------------------------------------------------------

# Worker Endpoints

## /secure

Returns authenticated identity information.

Example response:

    user@example.com authenticated at 2026-03-09T10:22:14Z from AU

Example URL:

    https://tunnel.duong-dong.com/secure

------------------------------------------------------------------------

## /secure/{COUNTRY}

Returns the country flag image stored in R2.

Example:

    https://tunnel.duong-dong.com/secure/AU

This retrieves:

    flags/au.png

from the private R2 bucket.

------------------------------------------------------------------------

# Project Structure

    secure-worker
    │
    ├── src
    │   └── index.js
    │
    ├── wrangler.jsonc
    │
    └── README.md
