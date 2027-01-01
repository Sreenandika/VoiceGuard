# Contributing to VoiceGuard

## Branches and ownership

`main` is for stable releases. `develop` integrates reviewed work. The repository owner creates and publishes `develop` from `main` after the Phase 0 foundation is approved. Feature branches start from `develop` and target it in pull requests.

| Owner | Area | Planned initial branch |
| --- | --- | --- |
| Sreenandika | Repository management and `frontend/` | `feature/frontend` |
| Waasim | `backend/`, LiveKit and audio streaming | `feature/backend` |
| Nandana | `ai_detection/` and model evaluation | `feature/ai-detection` |
| Swathy | `scam_detection/`, speech recognition and scam detection | `feature/scam-detection` |

Once the owner publishes `develop`, start from the repository root in PowerShell. Set the branch to your own branch from the table.

```powershell
git fetch origin
$voiceguardBranch = 'feature/frontend'
git switch -c $voiceguardBranch origin/develop
```

If your feature branch already exists on GitHub, use `git switch --track "origin/$voiceguardBranch"`. If it already exists locally, use `git switch $voiceguardBranch`.

## Pull requests

1. Keep changes within the requested phase. Coordinate shared contract or cross-module changes with affected owners.
2. Use small commits in the form `type(scope): imperative summary`. Common types are `feat`, `fix`, `docs`, `test` and `chore`. Example commit message `docs(contracts): document audio chunk format`.
3. Run the affected tests and build using [the README commands](README.md). For shared interface changes, run both suites and verify connectivity.
4. Push your feature branch and open a PR into `develop`. Describe the change and list the actual test results. Request review from affected module owners and resolve feedback before merging.
5. The repository owner opens a reviewed release PR from `develop` into `main`.

Keep local secrets, recordings, datasets and model weights outside Git. Commit dependency lockfiles when dependencies change.
