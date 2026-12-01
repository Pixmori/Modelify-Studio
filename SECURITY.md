# Security Policy

## Reporting a vulnerability

Please do not report exploitable vulnerabilities in public issues.

Use GitHub's private vulnerability reporting feature for this repository, if enabled. Include:
- A concise description and impact.
- Reproduction steps or a proof of concept.
- Affected versions or commit.
- Any suggested mitigation.

Do not include real API keys, passwords, private images or personal data in reports.

## Security priorities

The project handles user-uploaded images, provider credentials and background jobs. Security reviews should pay particular attention to:
- Cross-user authorization and object ownership.
- Server-side request forgery in configurable provider endpoints.
- Secret encryption, access and log redaction.
- Upload validation and image-processing vulnerabilities.
- Signed URL scope and expiry.
- Queue job integrity and duplicate execution.
- Dependency and container image vulnerabilities.

## Supported versions

No stable release has been published yet. Security support details will be added with the first release.
