# VoiceGuard frontend

VoiceGuard is an internet voice calling interface with contextual warnings for possible synthetic speech and suspicious requests. Phase 1 provides the public pages and an interactive development workspace. It uses React, TypeScript, Vite, Tailwind CSS, React Router and Lucide. Tests use Vitest and React Testing Library.

## Run locally

Use Node.js 22.12+ on the 22.x line or Node.js 24.x. From the repository root in Windows PowerShell:

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd run dev
```

Open [http://127.0.0.1:5173/](http://127.0.0.1:5173/). The server uses port 5173. For the optional backend health check, copy `.env.example` to `.env` if it does not exist. Set `VITE_API_URL` to the FastAPI base URL, which defaults to `http://127.0.0.1:8000`. This setting is public and must contain no credentials. Restart Vite after editing it. See the [root README](../README.md) for FastAPI setup.

## Routes

| Path | Page | Availability |
| --- | --- | --- |
| `/` | Landing | Public |
| `/login`, `/register`, `/forgot-password` | Account forms with client-side validation | Public forms |
| `/dashboard`, `/contacts` | Communication dashboard and directory | Development |
| `/call-preview` | Scenario launcher and contact picker | Development |
| `/call-preview/incoming/:contactId` | Accept or decline a sample incoming call | Development |
| `/call-preview/outgoing/:contactId` | Connecting, ringing, cancel and simulated outcomes | Development |
| `/call-preview/active/:contactId` | Timer, audio controls and sample analysis | Development |
| `/history`, `/alerts` | Call and security alert details, filters and review | Development |
| `/profile`, `/settings` | Temporary profile and local preferences | Development |
| `/system-status` | Live backend health check | Public diagnostic |
| `/design-preview` | Shared design and form controls | Development |
| Unrecognized path | 404 page with recovery links | Public |

Vite serves browser routes on refresh. When deploying the built SPA, configure its host to serve `index.html` for client-side routes. The production build excludes the communication preview routes and fixtures.

## Preview a call and its warnings

1. Open `/login`, then select **Preview Dashboard**. Development routes also work directly without credentials.
2. From the dashboard open **Call Preview**, choose a contact and select **Incoming call** or **Outgoing call**. The **Call** action in Contacts also opens the outgoing preview.
3. Accept an incoming call or select **Simulate answered** on an outgoing call. Use **Development controls** → **Analysis scenario** to select normal, pending, unavailable or insufficient analysis, or any of the six warning categories.
4. Dismiss a warning or end the call. Open **Call History** to view the finished session and **Security Alerts** to review its warnings. A dismissed warning can still be reviewed in alert history.
5. Open **Profile** to try editing an in-memory sample profile. **Settings** supports light, dark and system appearance. The browser stores only appearance and interface preference values.

Profile changes, uploaded preview avatars, completed call previews and reviewed alerts last for the current page runtime. Refreshing the browser resets them. Notification preferences are recorded locally for future integration. Audio devices and account changes require real services.

## Source layout

| Folder | Role |
| --- | --- |
| `src/routes/` | Browser paths, async preview loading and 404 fallback |
| `src/pages/` | Screens and feature-level interaction |
| `src/components/` | Shared brand, buttons, fields, avatars, layouts, call controls and warning copy |
| `src/hooks/` | Timers, theme and reusable screen behaviour |
| `src/services/` | Health request, preview stores and integration interfaces |
| `src/types/` | Shared contact, profile, call, security and history payloads |
| `src/fixtures/` | Fictional users, calls, warnings and simulated scenario results |
| `src/styles/` | Theme tokens and screen styles |

## Test and build

Run from `frontend/`:

```powershell
npm.cmd test
npm.cmd run build
```

The build runs TypeScript checking before Vite bundles the application. No ESLint script is configured. For local production inspection after building, run `npm.cmd exec -- vite preview`.

## Integration status

Sign-in, account creation, password reset delivery, contacts and history persistence, LiveKit signaling and media, microphone capture, analysis services and WebSocket delivery are pending. The only currently connected backend operation is `GET /health`. See the [integration guide](INTEGRATION_GUIDE.md) for proposed API shapes and the files to update.
