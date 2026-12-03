# AI Provider Integration

> **Status: Interface design.** OpenAI and Google Gemini are planned integration targets. Neither should be considered implemented or supported until its adapter is merged, tested, and documented against the provider's current official API.

## Provider strategy

The application uses a provider-neutral, server-side adapter design. A mock provider is planned for local development and automated tests. Real providers are integrated one at a time.

## Adapter responsibilities

Each adapter is responsible for:

- Vendor-specific authentication.
- Model and capability declaration.
- Request construction and response validation.
- Input-image handling.
- Error normalization.
- Timeouts and safe retry behavior.
- Provider-specific limitations and documentation.

The application and UI should not depend directly on vendor-specific request formats.

## Capability declaration

An adapter should explicitly describe:

- Reference-image support and maximum image count.
- Accepted input MIME types.
- Supported aspect ratios or dimensions.
- Output formats and resolutions.
- Maximum output count.
- Synchronous or asynchronous generation behavior.
- Status polling and cancellation support, where available.

The UI must not expose options the selected model cannot fulfill.

## Security requirements

- Keep provider keys server-side.
- Never send decrypted credentials to the browser.
- Redact credentials and authorization headers from logs.
- Resolve source asset IDs to authorized storage objects on the server; do not trust arbitrary browser-supplied URLs.
- Validate provider output before storing it.
- Avoid blind retries after an ambiguous timeout that may have submitted a billable request.

## Integration checklist

- [ ] Verify the current official provider API and supported models.
- [ ] Implement adapter and capability declaration.
- [ ] Validate request and response payloads.
- [ ] Normalize provider errors.
- [ ] Add timeout and safe retry handling.
- [ ] Add mock-based unit and contract tests.
- [ ] Verify input-image and output-asset persistence.
- [ ] Document configuration, limitations, and data handling.
- [ ] Run an end-to-end test with a real provider.

See the engineering contract in [docs/PROVIDERS.md](../PROVIDERS.md).
