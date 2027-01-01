# Scam language detection

Swathy owns this package. It will transcribe speech and evaluate conversation context for suspicious language patterns. The pipeline consumes audio chunks independently of synthetic speech detection.

- `transcription/` will hold speech-to-text adapters.
- `rules/` will hold explainable indicators and rule definitions.
- `analysis/` will hold context handling and scam result mapping.
- `tests/` will hold transcription, rules and analysis tests.

Phase 0 provides the package layout. See [the proposed contracts](../docs/api_contracts.md) for inputs and outputs.
