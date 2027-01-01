# API contracts

## Implemented in Phase 0

`GET /health` has no request body and returns HTTP 200 with:

```json
{
  "status": "ok",
  "service": "VoiceGuard Backend"
}
```

## Proposed for later phases

These are draft internal payloads and warning messages. Transport and endpoint details will be defined during integration.

Use opaque strings for IDs, UTC ISO 8601 strings for timestamps and nonnegative integer milliseconds for durations and processing time. The processing time measures work in the reporting pipeline stage. `captured_at` refers to the start of an audio chunk. Keep payloads free of credentials and redact sensitive data from errors.

**Analysis status** uses `pending`, `completed`, `unavailable` or `error`. A status of `unavailable` indicates missing or insufficient input, an unsupported format or an unavailable dependency. A status of `error` indicates a failed attempt. Result-specific fields are null or omitted unless completed. The `error` field is null for `pending` and `completed`, and contains a stable `code`, a sanitized `message` and a boolean `retryable` for `unavailable` or `error`.

| Payload | Proposed fields |
| --- | --- |
| Audio input | `session_id`, `track_id`, `chunk_id`, `sequence` (zero-based, per track), `captured_at`, `duration_ms`, `sample_rate_hz`, `channels`, `encoding`, `audio_bytes` (binary internal payload) |
| AI voice detection result | Common result fields, `model_version`, `label` (`likely_synthetic`, `likely_human` or `inconclusive`), `synthetic_score` (model score from 0 to 1 when available) |
| Transcription result | Common result fields, `model_version`, `text`, `language` (language tag when available), `is_final` |
| Scam detection result | Common result fields, `transcription_result_id`, `rules_version`, `assessment` (`suspicious`, `no_indicators` or `inconclusive`), `indicator_codes` (list of matched indicators) |
| Combined warning event | `event_id`, `session_id`, `track_id`, `chunk_id`, `emitted_at`, `severity` (`info` or `warning`), `warning_codes`, `analysis` (per-pipeline status, result ID if present and error if applicable) |
| Call session | `session_id`, `room_id`, `participant_ids`, `created_at`, nullable `started_at` and `ended_at`, `status` (`created`, `active`, `ended` or `failed`), nullable `error` |

**Common result fields** are `result_id`, `session_id`, `track_id`, `chunk_id`, `processed_at` (null until an outcome exists), `status`, `processing_time_ms` (null when no work ran), and `error`.

**Initial audio format** is signed 16-bit little-endian PCM, mono, 16 kHz (`encoding: pcm_s16le`, `channels: 1`, `sample_rate_hz: 16000`). Each pipeline can convert to a model-specific sample rate, tensor shape or scale as needed.

Treat pipeline statuses independently. A warning from a completed pipeline can be emitted while the other pipeline is pending or unavailable. An unavailable result, an inconclusive result and a completed result with no detected indicators each carry distinct meanings. None guarantees that a caller is safe.
