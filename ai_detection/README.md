# AI voice detection

Nandana owns this package. It will prepare incoming audio for a pretrained synthetic speech detector and evaluate the model on approved data. The pipeline consumes audio chunks independently of transcription.

- `preprocessing/` will hold format conversion and model input preparation.
- `inference/` will hold model adapters and result mapping.
- `tests/` will hold preprocessing, inference and evaluation tests.

Phase 0 provides the package layout. See [the proposed contracts](../docs/api_contracts.md) for inputs and outputs.
