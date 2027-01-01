# VoiceGuard frontend integration guide

The frontend currently calls `GET /health` against `VITE_API_URL`. It expects HTTP 200 with `{"status":"ok","service":"VoiceGuard Backend"}`. The system status page handles timeouts and unexpected responses. All other operations below are proposals for team review. [Shared API contracts](../docs/api_contracts.md)

## Proposed request and response boundaries

These examples show the frontend needs. Agree on final names, authentication and wire formats before implementing clients. In-browser Supabase Auth can fulfill the account operations directly. The auth paths below illustrate an equivalent backend adapter if the team chooses one.

| Operation | Proposed input | Proposed response |
| --- | --- | --- |
| Sign in, `POST /api/auth/sign-in` | `{email,password,remember}` | Session with user ID, access token, expiry |
| Register, `POST /api/auth/register` | `{fullName,email,password}` | `{confirmationRequired}` |
| Request reset, `POST /api/auth/password-reset` | `{email}` | Generic acknowledgement |
| Logout, `POST /api/auth/sign-out` | Current session | Empty success response |
| Profile, `GET /api/me`, `PATCH /api/me` | Update fields `{fullName,email}` for PATCH | `{id,fullName,email}` |
| Contacts, `GET /api/contacts` | Optional name query | List with participant ID, name, role, favourite and availability |
| Create call, `POST /api/calls` | `{contactId}` | Shared call session |
| Load or transition call, `GET /api/calls/:id`, `POST /api/calls/:id/actions` | Action `accept`, `decline`, `cancel` or `end` | Updated shared call session |
| LiveKit credential, `POST /api/calls/:id/livekit-token` | Authorized call session ID | `{url,token,expiresAt}` |
| Call history, `GET /api/history/calls`, `GET /api/history/calls/:id` | Optional name, direction, date range and cursor | Paged call summaries or one call detail |
| Alert history, `GET /api/history/alerts` | Optional severity, category, date range and cursor | Paged warning events with review status |
| Mark reviewed, `PATCH /api/history/alerts/:eventId` | Warning code if the event contains several categories | Warning event reference and review timestamp |

Use `{items,nextCursor}` for paged responses. Call history needs a participant summary, direction, session timestamps and a protection snapshot with independent voice and scam outcomes. Alerts need a stable warning event ID, linked call ID and review timestamp. Review actions should be safe to retry without creating duplicate entries.

## Auth and permissions

Use the approved Supabase session mechanism for refresh and logout. Apply authorization to every profile, call, history and alert operation, and validate session membership before issuing media credentials or subscribing to events. Keep service-role keys and LiveKit secrets on the server. Reset requests should return a generic acknowledgement. Agree on the redirect and confirmation flow before connecting the forms.

## Call and event flow

1. Create or receive a shared call session with status `created`. The UI separately represents incoming, connecting and ringing while the signaling layer negotiates.
2. Accept the call, request a short-lived room token and connect through LiveKit. The final signaling and media readiness should control when the session becomes `active` and the call timer starts. Route permission failures and unavailable devices to explicit states.
3. Subscribe to authorized call events. A proposed WebSocket route is `/api/calls/:id/events`. The team should choose the subscription authentication mechanism. Use a typed envelope with a message type and payload for call state, analysis updates and warnings.
4. Send warning envelopes with the shared `event_id`, `session_id`, `track_id`, `chunk_id`, `emitted_at`, severity, warning codes and independent analysis references. A stable `event_id` lets the frontend deduplicate events and preserve dismissal across reconnects. Treat an expired or lost subscription as unavailable analysis.
5. Decline, cancel, timeout and hangup need explicit outcomes. End or fail the shared session, unsubscribe from events, disconnect the room and release its audio tracks and timers. Warning severity alone should never disconnect a call.

The shared internal audio format is mono 16 kHz PCM. Each model can adapt it to its inputs. The browser should receive only the resulting call state and analysis data required by the UI. Keep raw audio, full transcripts, credential values and sensitive request details out of the history payloads.

## Replace preview adapters

| Area | Current files and integration step |
| --- | --- |
| Shared boundaries | `src/services/contracts.ts` lists frontend service interfaces. Extend them once the team agrees on endpoint schemas. `src/types/` holds contact, call, security, account and history models. |
| Authentication | `src/pages/LoginPage.tsx`, `RegisterPage.tsx`, and `ForgotPasswordPage.tsx` validate inputs. Replace the pending notices with authenticated requests and handle results, failures and expiry. |
| Profiles and contacts | Replace `src/services/previewProfile.ts` and `previewDirectory.ts` reads with authenticated adapters. Remove the preview user fixture from production routes. |
| Calling | `src/pages/CallPreviewPage.tsx` currently drives the shared call components with preview timers. Introduce a LiveKit and signaling controller behind those typed component props. Keep `src/hooks/useActiveCallPreview.ts`, `useOutgoingPreview.ts`, and `src/services/callPreview.ts` available for development testing. |
| Analysis and alerts | Feed the adapted event payload into `src/components/warnings/ProtectionPanel.tsx` and `SecurityWarnings.tsx`. Keep per-pipeline statuses independent. Replace `src/services/previewHistory.ts` with the agreed history endpoints. |
| Route access | `src/routes/AppRoutes.tsx` gates preview screens with `import.meta.env.DEV`. Add separate authenticated routes when the real workspace is ready. |
| Data fixtures | `src/fixtures/communicationPreview.ts`, `callHistoryPreview.ts`, and `callScenarios.ts` provide sample identities, history and analysis. Keep them behind the preview routes. |

## Decisions for team review

- Decide how Supabase IDs map to contact IDs, call participant IDs and LiveKit identities, and how to represent presence and profile photos.
- Agree on the call invitation and timeout protocol, the meaning of reconnecting, and who can create or join each room.
- Confirm warning code vocabulary, per-pipeline envelope keys, severity mapping, event replay, ordering and dismissal versus reviewed state. The draft severity values `info` and `warning` differ from the UI’s caution and high-risk presentation, which currently derives from warning codes.
- Confirm pagination, date boundary and retention rules, who may review or view history, and where sanitized summaries are stored. No history endpoint or persistence schema exists today.
- Agree how HTTP errors and socket outages are surfaced, including the distinct states for insufficient audio, unavailable analysis and no current indicators.
