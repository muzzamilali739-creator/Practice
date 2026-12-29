# Use Case Descriptions

## UC-01: Transfer Funds

| Field | Details |
|---|---|
| ID | UC-01 |
| Name | Transfer Funds |
| Primary actor | Customer |
| Pre-conditions | Customer is logged in.<br>Customer owns the source account. Destination account exists. |
| Main flow | 1. Customer opens Transfer.<br>2. Customer selects source account, enters destination account number and amount.<br>3. Customer enters 6-digit PIN.<br>4. System checks PIN and ownership (include: Authenticate).<br>5. System checks account status, transfer limit, balance and daily limit.<br>6. System takes money from source and adds it to destination.<br>7. System saves the transaction and audit entry.<br>8. Notification Service sends SMS/email alerts to both account owners. |
| Alternate / exception flow | A1. Wrong PIN or not the owner: blocked.<br>A2. Account not found, or same account selected: rejected.<br>A3. Source or destination frozen: blocked.<br>A4. Not enough balance, daily limit crossed or Savings minimum broken: rejected.<br>A5. Fixed Deposit not matured: rejected.<br>A6. Transfers disabled or bank transaction limit crossed by admin setting: rejected.<br>A7. Balance below alert level after transfer: low balance alert is also sent. |
| Post-conditions | Success: both balances are updated and the transaction is recorded.<br>Failure: no balance changes. |

## UC-02: Withdraw Money

| Field | Details |
|---|---|
| ID | UC-02 |
| Name | Withdraw Money |
| Primary actor | Customer |
| Pre-conditions | Customer is logged in and owns the account. |
| Main flow | 1. Customer opens Withdraw.<br>2. Customer selects account and enters amount and PIN.<br>3. System checks PIN and ownership (include: Authenticate).<br>4. System checks status, limits, balance and account type rules.<br>5. System reduces the balance and daily allowance.<br>6. System saves the transaction and audit entry.<br>7. Notification Service sends an alert. |
| Alternate / exception flow | A1. Wrong PIN: blocked.<br>A2. Frozen account: blocked.<br>A3. Not enough balance, daily limit, Savings minimum or bank transaction limit: rejected.<br>A4. Fixed Deposit not matured: rejected.<br>A5. Low balance after withdrawal: extra alert is sent. |
| Post-conditions | Success: balance is reduced and the transaction is recorded.<br>Failure: no balance changes. |

## UC-03: Reverse Transaction

| Field | Details |
|---|---|
| ID | UC-03 |
| Name | Reverse Transaction |
| Primary actor | Bank Admin |
| Pre-conditions | Admin is logged in.<br>A deposit, withdrawal or transfer exists and is not already reversed. |
| Main flow | 1. Admin views transactions (View Transaction).<br>2. Admin chooses Reverse on one transaction (extend).<br>3. Admin enters PIN.<br>4. System checks admin role and PIN.<br>5. System rebuilds the command and calls undo().<br>6. System saves a new reversal entry linked to the old one.<br>7. Notification Service sends alerts. |
| Alternate / exception flow | A1. Wrong PIN or not an admin: blocked.<br>A2. Transaction not found: rejected.<br>A3. Already reversed: rejected.<br>A4. Interest, fee or reversal entry: cannot be reversed.<br>A5. Money no longer available in the account: rejected. |
| Post-conditions | Success: money is restored. Both entries stay in the audit log.<br>Failure: no balance changes. |
