# Contributing

Thanks for your interest in Modelify Studio.

The project is in early development. Design discussions, bug reports and focused pull requests are welcome.

## Before starting

- Read the architecture and roadmap documents.
- Search existing issues before opening a duplicate.
- For substantial changes, open an issue first to agree on scope.
- Do not submit credentials, private user images or other sensitive data.

## Pull requests

- Keep changes focused and explain the problem they solve.
- Include tests for behavior changes.
- Update documentation and the changelog when appropriate.
- Run the checks available in the repository before requesting review.
- Do not claim provider capabilities without verifying the provider's current API documentation.

## Provider integrations

A provider integration should include:
- Capability declarations.
- Request and response validation.
- Normalized error mapping.
- Timeout and retry behavior.
- Secret redaction.
- Tests using mocked provider responses.
- Documentation of API requirements and known limitations.

## License

By intentionally submitting a contribution for inclusion, you agree that it is provided under the project's Apache License 2.0, subject to that license's terms.
