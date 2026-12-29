# Migration status

## Done

- Java 21 backend, split into classes by design pattern (see `README.md`).
- Admin-only access to sample accounts, test scenarios, project documents and the source download.
- Fixed: dashboard reload and all money actions failing with "Sign in to continue".
- Fixed: reversal applied twice.
- Fixed: unmatured fixed deposits could be withdrawn.
- Fixed: missing low-balance alerts.
- Fixed: a reversed withdrawal or transfer still counted against the daily limit.
- Fixed: Demo Lab transfer and reversal tests failing.
- Fixed: HTTPS requests rejected, Docker port mismatch, missing source download.

## Tested

- API and browser tests on Java 21, using Ubuntu's Jackson 2.14 and SQLite JDBC 3.44.

## Implemented but not yet verified

- Brevo registration email verification: six-digit OTP, five-minute expiry, five-attempt limit, 60-second resend cooldown, and welcome email after account creation.

## Not verified

- `mvn clean package` with the versions in `pom.xml`, and the Docker image build.
- End-to-end registration, OTP expiry/attempt/resend behavior, and live Brevo OTP/welcome email delivery.
- Parity with the original Python server, whose code and tests are not in this repository.
