<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=c4aee0&text=TSun%20Dicordd%20Api&fontColor=ffffff&fontSize=52&fontAlignY=34&animation=fadeIn&desc=Discord%20And%20Github%20Avatar%20Api&descAlignY=54&descSize=18&strokeWidth=1"/>

<br/>

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SaeedX302/Discord-pfp-api)
&nbsp;
![Version](https://img.shields.io/badge/version-3.1.0-7bbfe8?style=for-the-badge&labelColor=1a2030&logo=semver&logoColor=white)
![License](https://img.shields.io/badge/license-Free%20To%20Use-c4aee0?style=for-the-badge&labelColor=1a2030)
![No Auth](https://img.shields.io/badge/auth-None%20Required-a8c97a?style=for-the-badge&labelColor=1a2030)
![Rate Limit](https://img.shields.io/badge/rate%20limit-100%20req%2Fmin-f0a882?style=for-the-badge&labelColor=1a2030)

---

<div align="center">

## ✦ What Is This?

</div>

A **free, no-auth, production-ready** REST API for fetching Discord and GitHub profile data — avatars, banners, badges, repos, and more. Blazing fast with 6-hour caching, multi-token rotation, and WebP auto-detection.

<div align="center">

| 🚀 100 req/min | 🗄️ 6h Cache | 🔄 Multi-token | 🖼️ WebP Auto |
|:-:|:-:|:-:|:-:|

</div>

---

<div align="center">

## 🚀 Quick Start

</div>

**Base URL:**
```
http://discord.tsunstudio.pw/
```

**Test it live →** [`GET /api`](http://discord.tsunstudio.pw/api)

---

<div align="center">

## 🎮 Discord Endpoints

</div>

### User & Profile

| Endpoint | Description |
|---|---|
| `GET /api/{userId}` | Full user info — avatar, badges, banner, accent color |
| `GET /api/user/{userId}/raw` | Raw Discord user object — all fields, flags, decorations |

### Avatar Images

| Endpoint | Size |
|---|---|
| `GET /api/pfp/{userId}/image` | **512px** |
| `GET /api/pfp/{userId}/smallimage` | **128px** |
| `GET /api/pfp/{userId}/bigimage` | **1024px** |
| `GET /api/pfp/{userId}/superbigimage` | **4096px** |
| `GET /api/pfp/{userId}/:size` | Custom — `16` `32` `64` `128` `256` `512` `1024` `2048` `4096` |

### Banner

| Endpoint | Description |
|---|---|
| `GET /api/banner/{userId}` | Banner URL as JSON |
| `GET /api/banner/{userId}/image` | Banner image stream — supports animated |

### Query Parameters

| Param | Values | Notes |
|---|---|---|
| `size` | `16` `32` `64` `128` `256` `512` `1024` `2048` `4096` | Override image size |
| `format` | `png` `webp` `gif` | Override format — auto-detects animated |


</div>

<details>
<summary><b>📋 Example — Avatar (1024px WebP)</b></summary>

```
GET /api/pfp/773952016036790272/image?size=1024&format=webp
```

</details>

<details>
<summary><b>📋 Example Response — <code>GET /api/773952016036790272</code></b></summary>

```json
{
  "profileUrl": "https://discord.com/users/773952016036790272",
  "cached": true,
  "id": "773952016036790272",
  "username": "yellowgreg",
  "display_name": "yellowgreg",
  "avatarUrl": "https://cdn.discordapp.com/avatars/773952016036790272/6cba9ad9eb855f53ae0374c7450e6fa9.png?size=512",
  "isAnimated": false,
  "bannerUrl": null,
  "bannerAnimated": false,
  "discriminator": "0",
  "accent_color": 921102,
  "banner_color": "#0e0e0e",
  "public_flags": 64,
  "badges": ["House Bravery"],
  "avatar_decoration": {
    "asset": "a_f997880d666be69b7782bb377617b4fd",
    "sku_id": "1462116613632426014",
    "expires_at": null
  }
}
```

</details>


---

<div align="center">

## 📦 Batch & Multi-Source

</div>

| Endpoint | Description |
|---|---|
| `GET /api/batch` | Fetch up to **50 users** in one request — auto-deduplicates |
| `GET /api/avatar/:identifier` | **Auto-detect** Discord ID or GitHub username — falls back gracefully |

<div align="center">

### Batch — Separator Formats
</div>

```
# Pipe (recommended)
/api/batch?ids=773952016036790272|804955810820128798

# Comma
/api/batch?ids=123,456,789

# Semicolon
/api/batch?ids=123;456;789
```
<div align="center">

### Multi-Source — Source Forcing
</div>

```
# Auto-detect
/api/avatar/YellowGregs
/api/avatar/773952016036790272

# Force source
/api/avatar/YellowGregs?source=github
/api/avatar/773952016036790272?source=discord
```

<details>
<summary><b>📋 Batch Response Example</b></summary>

```json
{
  "total": 2,
  "successful": 2,
  "failed": 0,
  "users": [
    {
      "id": "773952016036790272",
      "success": true,
      "username": "yellowgreg",
      "display_name": "yellowgreg",
      "avatarUrl": "https://cdn.discordapp.com/avatars/773952016036790272/6cba9ad9eb855f53ae0374c7450e6fa9.png?size=512",
      "isAnimated": false,
      "public_flags": 64,
      "badges": ["House Bravery"]
    },
    {
      "id": "804955810820128798",
      "success": true,
      "username": "wspboy12",
      "display_name": "스타크",
      "avatarUrl": "https://cdn.discordapp.com/avatars/804955810820128798/6b354ac7e07f4e988e38dee6f55d38ce.png?size=512",
      "isAnimated": false,
      "public_flags": 128,
      "badges": ["House Brilliance"]
    }
  ]
}
```

</details>

---

<div align="center">

## 🐙 GitHub Endpoints

</div>

| Endpoint | Description |
|---|---|
| `GET /api/github/{username}` | User profile — name, bio, followers, repos, location |
| `GET /api/github/{username}/pfp` | GitHub avatar image stream |
| `GET /api/github/{username}/repos` | Public repositories list |
| `GET /api/github/{username}/gists` | Public gists list |

### Query Parameters

| Param | Values | Default |
|---|---|---|
| `limit` | `1–100` | `30` |
| `sort` | `updated` `created` `pushed` `full_name` | `updated` |

<details>
<summary><b>📋 Example Response — <code>GET /api/github/YellowGregs</code></b></summary>

```json
{
  "id": 172260606,
  "username": "YellowGregs",
  "display_name": "YellowGreg",
  "avatarUrl": "https://avatars.githubusercontent.com/u/172260606?v=4",
  "profileUrl": "https://github.com/YellowGregs",
  "bio": "Joined GitHub on March 10, 2022.",
  "public_repos": 32,
  "followers": 17,
  "following": 18,
  "location": "USA",
  "company": null,
  "blog": ""
}
```

</details>

---

<div align="center">

## 📊 Status & Embeds

</div>

| Endpoint | Description |
|---|---|
| `GET /api/status` | Overall API health + uptime |
| `GET /api/status/services` | Per-service status with response times |
| `GET /api/status/embed` | Live SVG badge — embed anywhere |

<div align="center">

### Embed in Your README
</div>
<div align="center">

![API Status](https://discord.tsunstudio.pw//api/status/embed?theme=dark&label=TSun%20Discord%20API)``
</div>

<div align="center">

### Embed Customization

| Param | Values | Example |
|---|---|---|
| `theme` | `dark` `light` | `theme=light` |
| `size` | `sm` `md` `lg` | `size=lg` |
| `label` | any text | `label=My%20API` |
| `accent` | `#rrggbb` | `accent=%237bbfe8` |
| `rounded` | `true` `false` | `rounded=true` |
| `border` | `true` `false` | `border=true` |
| `width` / `height` | any px | `width=300&height=80` |
</div>

<details>
<summary><b>📋 Example Response — <code>GET /api/status</code></b></summary>

```json
{
  "status": "operational",
  "uptime": 99,
  "responseTime": 36,
  "lastChecked": "2026-03-02T21:06:21.508Z",
  "region": "Global",
  "version": "1.1.0",
  "services": {
    "total": 4,
    "operational": 4,
    "degraded": 0,
    "down": 0
  },
  "performance": {
    "cache_hit_rate": 99,
    "total_incidents_7d": 0,
    "average_response_time_7d": 36
  }
}
```

</details>

---

<div align="center">

## 📋 Full Endpoint Reference

<details>
<summary><b>Click to expand all endpoints</b></summary>

| Endpoint | Method | Description |
|---|---|---|
| `/api` | `GET` | API docs and endpoint list |
| `/api/version` | `GET` | Version info and changelog |
| **— Discord —** | | |
| `/api/{userId}` | `GET` | User info — avatar, badges, banner, colors |
| `/api/user/{userId}/raw` | `GET` | Raw Discord user object |
| `/api/pfp/{userId}/image` | `GET` | Avatar 512px |
| `/api/pfp/{userId}/smallimage` | `GET` | Avatar 128px |
| `/api/pfp/{userId}/bigimage` | `GET` | Avatar 1024px |
| `/api/pfp/{userId}/superbigimage` | `GET` | Avatar 4096px |
| `/api/pfp/{userId}/:size` | `GET` | Avatar custom size |
| `/api/banner/{userId}` | `GET` | Banner URL JSON |
| `/api/banner/{userId}/image` | `GET` | Banner image stream |
| **— Batch & Multi —** | | |
| `/api/batch` | `GET` | Up to 50 users at once |
| `/api/avatar/:identifier` | `GET` | Discord + GitHub auto-detect |
| **— GitHub —** | | |
| `/api/github/{username}` | `GET` | GitHub user profile |
| `/api/github/{username}/pfp` | `GET` | GitHub avatar |
| `/api/github/{username}/repos` | `GET` | Public repos |
| `/api/github/{username}/gists` | `GET` | Public gists |
| **— Status —** | | |
| `/api/status` | `GET` | Overall API health |
| `/api/status/services` | `GET` | Per-service status |
| `/api/status/embed` | `GET` | Live SVG status badge |

</details>
</div>

---

<div align="center">

## ☁️ Deploy Your Own

</div>

Click below to clone and deploy your own instance to Vercel in one click:

<div align="center">

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SaeedX302/Discord-pfp-api)

</div>

---

<div align="center">

## 🔗 References

[![Discord Docs](https://img.shields.io/badge/Discord%20API-Docs-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/developers/docs/intro)
&nbsp;
[![GitHub Docs](https://img.shields.io/badge/GitHub%20REST%20API-Docs-181717?style=for-the-badge&logo=github&logoColor=white)](https://docs.github.com/en/rest)
&nbsp;
[![Vercel Docs](https://img.shields.io/badge/Vercel-Docs-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/docs)

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:c4aee0,100:7bbfe8&height=120&section=footer" width="100%"/>

</div>
