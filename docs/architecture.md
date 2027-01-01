# Architecture

## Phase 0

The React frontend checks the FastAPI backend with an HTTP GET to `/health` on page load. The backend permits the default local Vite origins on port 5173. The result reflects backend health at the time of the request. Phase 0 runs locally with no external accounts or keys.

## Planned system

LiveKit will carry browser-to-browser call audio. A backend worker will receive incoming tracks for sessions authorized for analysis, associate audio chunks with session and track IDs, and normalize them to mono 16 kHz. Each pipeline can adapt that format to its model requirements.

- **AI voice detection** will consume audio chunks and run a pretrained synthetic speech detector with PyTorch. Model evaluation will measure detection quality and latency.
- **Scam language detection** will independently consume audio chunks, transcribe them with Faster-Whisper, and evaluate suspicious language in conversation context.
- **Backend orchestration** will correlate results by session, track and chunk, retain each pipeline's status, and publish warning events to authorized clients over WebSockets.
- **React frontend** will show warnings to the user during the call. A failure or incomplete result in either pipeline will be visible as unavailable analysis.
- **Supabase Auth and PostgreSQL** are planned for authentication and authorized session metadata. Audio and transcript retention require a team decision before persistence is implemented.

See [API contracts](api_contracts.md) for proposed payloads.
