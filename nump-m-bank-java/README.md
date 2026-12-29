# NUMP-M Bank — Java Backend Migration

This project is a Java-backend migration of the supplied NUMP-M Bank source. The browser client remains HTML, CSS, and vanilla JavaScript; SQLite remains the persistence layer.

## Requirements

- Java 21 or newer
- Maven 3.9 or newer

## Run locally

From the project root:

```bash
mvn clean package
java -jar target/nump-m-bank-1.0.0.jar
```

Open http://127.0.0.1:3000. Keep the terminal open to see server messages. Press `Ctrl+C` to stop the server.

Override host and port with `HOST` and `PORT`, or use `--host` and `--port` arguments. The SQLite workspace is stored at `.data/bank.sqlite` and is retained between restarts.

## Email verification (Brevo)

New customer registration uses a Brevo transactional email. Set the API key as an environment variable before starting the server; never put the key in source code or commit it to GitHub.

Windows Command Prompt (current terminal only):

```cmd
set BREVO_API_KEY=your_actual_brevo_api_key
mvn clean package
java -jar target/nump-m-bank-1.0.0.jar
```

For a permanent Windows setup, add a user environment variable named `BREVO_API_KEY`, then restart IntelliJ or the terminal. On a hosting provider, add the same variable in the service's environment settings.

The sender must be verified in Brevo: **Muzzammil Shaukat** (`muzzammilshaukat@gmail.com`). Registration sends a six-digit code that expires after five minutes. The code is stored as a hash, five incorrect attempts invalidate the challenge, and resend is limited to once per 60 seconds. The customer account is created only after successful verification. A welcome email is then sent automatically.

## Transfer receipt emails

After a successful transfer, the sender gets a **Transfer confirmation** and the receiver gets a **Money received** email. Both have a PDF receipt attached, with the transaction ID, date and time (Pakistan time), names, masked account numbers, amount, type and status.

### Environment variables

| Variable | Needed | Use |
|---|---|---|
| `BREVO_API_KEY` | Yes, to send email | Brevo API key (also used for registration and password reset) |

No other variable or library is needed. The sender address above must stay verified in Brevo.

### Setup and test

1. Set `BREVO_API_KEY` (see above) and start the server from the same terminal. In IntelliJ, add it under **Run > Edit Configurations > Environment variables**.
2. Register two customers with **real** email addresses that you can open.
3. In each, open an account. Deposit money into the sender's account.
4. Transfer to the receiver's account number. Check both inboxes and spam folders.

### How it behaves

- Email is sent only after the transfer is saved in the database. Rejected transfers send nothing.
- Email runs in the background. If it fails, the transfer stays successful and the console shows a `[NUMP-M Bank receipt email]` line. There is no automatic retry, and stopping the server drops unsent emails.
- Sample profiles (`@numpm.demo`) are skipped because those addresses do not exist.
- A transfer between your own accounts sends both emails to you.
- The PDF shows Latin letters only; other characters appear as `?`.
- Without `BREVO_API_KEY`, transfers work normally and no email is sent.

## Admin balance adjustments

In **Admin workspace → Account Management**, choose **Adjust balance** on a customer's account. Select Credit or Debit, enter an amount and reason, then confirm with the administrator's six-digit PIN. Adjustments are recorded as ledger transactions and audit entries, trigger the account's in-app transaction notifications, and can be reversed from Transaction Management. Debits cannot overdraw an account or take a Savings account below its PKR 100 minimum balance. Each adjustment is limited to PKR 1,000,000.

## Demo profiles

Sample accounts, test scenarios and project files appear only in the **Admin workspace**, after signing in as `admin@numpm.demo`. The Docker image listens on port 8080 unless `PORT` is set.

| Profile | Email | PIN |
|---|---|---|
| Muzzammil Shahid, customer | `shahid@numpm.demo` | `123456` |
| Pinkal Mankani, customer | `pinkal@numpm.demo` | `234567` |
| Sample Teller, bank teller | `teller@numpm.demo` | `345678` |
| Muzzammil Shaukat, bank admin | `admin@numpm.demo` | `654321` |

Shared sample password: `AsterDemo1!`.

Extra demo customers: Muhammad Umair (`umair@numpm.demo`) and Noman Ahmed (`noman@numpm.demo`), PIN `123456`.

Sample data is loaded only into a new workspace. To see these names on an existing install, stop the server and delete the `.data` folder (this erases saved demo transactions).

## Sample input and output

Run on a new workspace (date 28 Dec 2026). Amounts are in PKR. Transaction numbers and dates will differ on your run.

| # | Input | Output |
|---|---|---|
| 1 | `shahid@numpm.demo`, PIN `123456`: transfer 75.00 from Savings `10003482` to `10005619` | Success. Savings goes from 12,500.00 to 12,425.00 |
| 2 | Same user: withdraw 1,001.00 from Savings | `Daily withdrawal limit exceeded.` |
| 3 | Transfer 10.00 with PIN `000000` | `Incorrect PIN. The account operation was blocked.` |
| 4 | `admin@numpm.demo`, PIN `654321`: reverse the transfer from step 1 | `Transaction TX-100018 reversed.` |
| 5 | Admin: reverse the same transfer again | `This transaction has already been reversed.` |
| 6 | Admin: run month-end for `2026-12` | `Month-end completed for 2026-12.` Savings `10003482` gets 31.25 interest. Current `10007061` pays 12.00 fee |

Server console alert for step 1 (shortened):

```text
[NUMP-M Bank simulated SMS/email] {"message":"PKR 75.00 debited from Savings Account. Transfer to Savings Account.","channel":"SMS",...}
[NUMP-M Bank simulated SMS/email] {"message":"PKR 75.00 debited from Savings Account. Transfer to Savings Account.","channel":"Email",...}
```

## Project layout

- `src/main/java/com/numpmbank/Main.java` — HTTP server, sessions and static files.
- `Bank.java` — banking operations; `WorkspaceStore.java` — SQLite persistence; `Security.java` — hashing.
- `Account.java` and its three subclasses — abstraction, inheritance, Template Method.
- `Transaction.java`, `Deposit`, `Withdraw`, `Transfer` — Command.
- `AccountProxy.java`, `BankAccount.java` — Protection Proxy.
- `TransactionPublisher`, `TransactionObserver`, `LowBalanceObserver`, `NotificationService` — Observer.
- `TransactionReceipt`, `ReceiptPdf`, `ReceiptMailer`, `BrevoEmailService` — transfer receipt emails.
- `src/main/resources/demo-profiles.json` — sample sign-ins, sent only to a signed-in admin.
- `src/main/resources/seed-bank.json` — synthetic initial workspace generated from the original project's seed routine.
- `dist/client/` — original browser application assets, copied without intentional edits.
- `drizzle/0000_initial.sql` — original SQLite schema.
- `docs/` — original project diagrams and guide.

## Status

See `MIGRATION_STATUS.md` for what has been tested and what has not.
