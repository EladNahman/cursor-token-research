# Cursor Token Extraction Research (VS Code Extension)

## Security Research Project — Vulnerability Discovery

This repository contains a small experimental VS Code extension created as part of my personal security research into how developer tools store sensitive authentication material on local machines.

While investigating Cursor, I discovered that authentication tokens and machine identifiers are stored unencrypted inside a local SQLite database. This extension demonstrates that those values can be extracted by a malicious VS Code extension.

Cursor’s API has already been partially reverse engineered in public such as https://github.com/eisbaw/cursor_api_demo, showing that valid access tokens can be used to perform authenticated actions against Cursor services.

This provides strong evidence that storing these tokens in an accessible local database introduces a real security risk. If obtained by an untrusted extension, these credentials would allow unauthorized use of a Cursor account.