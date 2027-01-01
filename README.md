# VoiceGuard

**Real-Time AI-Generated Voice Detection and Scam Call Awareness**

VoiceGuard is a four-member final-year B.Tech Information Technology project for internet voice calls. Its goal is to analyze incoming call audio and warn users about potentially AI-generated speech or suspicious conversation patterns. The two planned pipelines are pretrained synthetic speech detection and speech-to-text followed by contextual scam language detection.

## Development status

Phase 0 provides a local status page and the FastAPI `GET /health` endpoint. Call handling, detection, authentication, persistence and in-call warnings are planned. See [the roadmap](docs/progress.md), [architecture](docs/architecture.md) and [API contracts](docs/api_contracts.md).

## Stack

- Frontend uses React, TypeScript, Vite and Tailwind CSS.
- Backend uses Python, FastAPI and Uvicorn.
- Tests use Vitest and Pytest.
- Planned integrations include LiveKit, PyTorch, Faster-Whisper, Supabase PostgreSQL, Supabase Auth and WebSockets.

## Team

| Member | Responsibility |
| --- | --- |
| Nandana | AI voice detection and model evaluation |
| Sreenandika | Repository management and frontend |
| Swathy | Speech recognition and scam detection |
| Waasim | Backend, LiveKit and audio streaming |

## Repository layout

| Directory | Contents |
| --- | --- |
| `frontend/` | Vite configuration, React status page and rendering tests |
| `backend/` | FastAPI app, API/core/service package scaffolds and health test |
| `ai_detection/` | Preprocessing and inference package scaffolds and test directory |
| `scam_detection/` | Transcription, rules and analysis package scaffolds and test directory |
| `docs/` | Architecture, API contracts and progress |

## Windows setup and run

Install Git, Node.js 22.12+ on the 22.x line or Node.js 24.x with npm, and Python 3.12 on your PATH. Open the repository root in VS Code. Use two PowerShell terminals, each starting at the repository root. Phase 0 requires no external account or API key.

**Terminal 1 — backend**

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000
```

The explicit virtual environment interpreter works without activation. If you prefer to activate it in PowerShell, run `.\.venv\Scripts\Activate.ps1` and then use `python` in place of the explicit interpreter path. Restart Uvicorn after backend edits.

**Terminal 2 — frontend**

```powershell
Set-Location frontend
Copy-Item .env.example .env
npm.cmd ci
npm.cmd run dev
```

Create the frontend `.env` once. If it already exists, keep it and confirm `VITE_API_URL` points to the backend base URL. The default is `http://127.0.0.1:8000`. Restart Vite after changing the value. Only put public settings in `VITE_` variables.

## Verification

Run automated checks in a third PowerShell terminal starting at the repository root.

```powershell
.\.venv\Scripts\python.exe -m pytest backend/tests
Set-Location frontend
npm.cmd test
npm.cmd run build
```

1. With both services running, open [the local frontend](http://127.0.0.1:5173/). Expect **VoiceGuard**, **Frontend: Running** and **Backend: Connected**.
2. Open [the health endpoint](http://127.0.0.1:8000/health). Expect HTTP 200 with `{"status":"ok","service":"VoiceGuard Backend"}`.
3. Stop the backend with Ctrl+C in Terminal 1 and reload the frontend. Expect **Backend: Unavailable**. Restart the backend and reload to confirm recovery.

## Collaboration

`main` holds stable releases. The repository owner publishes `develop` for integration. Teammates branch from `develop`, run their checks and open PRs back into it. See [CONTRIBUTING.md](CONTRIBUTING.md) for branch names, setup commands, review and module ownership.
