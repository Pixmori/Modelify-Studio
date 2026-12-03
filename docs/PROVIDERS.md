# AI Provider Integration

## Provider strategy

The application will use a provider-neutral server-side adapter. Initial integration targets are OpenAI and Google Gemini, with a mock provider for local development and automated tests.

Provider support is capability-specific. A provider is not considered supported merely because it exposes an image API; its adapter must pass the Modelify Studio contract tests and document supported input and output behavior.

## Shared concepts

The application-level generation request should describe:

- One or more owned source asset IDs.
- A selected provider and model.
- A fashion model/style reference.
- A prompt or prompt-template reference.
- Aspect ratio and output options supported by the selected model.
- Requested output count within provider limits.

Do not pass arbitrary public URLs from the browser as source images. The server or worker should resolve authorized asset IDs to controlled storage objects.

## Capability declaration

Each adapter should declare, at minimum:

- Whether reference images are accepted.
- Maximum reference-image count and supported input formats.
- Supported aspect ratios or dimensions.
- Supported output formats and resolutions.
- Maximum output count.
- Whether generation is synchronous or asynchronous.
- Whether task status polling or cancellation is supported.
- Any model-specific constraints relevant to the UI.

The UI must derive available controls from the selected model's declared capabilities. It must not show an option that the adapter silently ignores.

## Normalized results and errors

A successful result should contain validated image bytes or a trusted provider result that the worker can safely retrieve and persist. Provider-hosted temporary URLs are not durable workspace assets.

Normalize errors into categories such as invalid configuration/authentication, unsupported capability, invalid input, rate limit/quota, transient provider failure, timeout with known or unknown submission outcome, policy rejection, and invalid provider response.

Retry only errors known to be safe to retry. A timeout after request submission can have an ambiguous billing outcome; do not blindly resubmit such requests.

## Credential handling

- Credentials are configured and used server-side.
- Encrypt stored credentials at rest.
- Never return decrypted credentials to the browser.
- Redact credentials and authorization headers from logs.
- Do not store production keys in repository files or client-exposed environment variables.

## Integration checklist

- [ ] Confirm current official provider API documentation and supported models.
- [ ] Implement the adapter and capability declaration.
- [ ] Validate request and response payloads.
- [ ] Map provider errors into normalized categories.
- [ ] Add timeout and safe retry behavior.
- [ ] Add mocked unit tests and contract tests.
- [ ] Verify source-image handling and output persistence.
- [ ] Document setup, pricing considerations, limitations, and data handling.
- [ ] Run an end-to-end test with a real provider before marking it supported.
