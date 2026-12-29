# Design Pattern Justification

| Pattern | Problem it solves | Participating classes | Files |
|---|---|---|---|
| Command | Each money action must be run, logged and undone later. | Transaction (command); Deposit, Withdraw, Transfer (concrete); Bank (client and invoker); Account (receiver) | Transaction.java, Deposit.java, Withdraw.java, Transfer.java, Bank.java (move, reverse, post) |
| Template Method | Month-end has the same order of steps, but interest and fees differ by account type. | Account: processMonthEnd() with calculateInterest(), applyFees(), generateStatement(); SavingsAccount overrides interest; CurrentAccount overrides fees | Account.java, SavingsAccount.java, CurrentAccount.java, FixedDepositAccount.java |
| Observer | Alerts must go out on every transaction and on low balance, without mixing alert code into money logic. | TransactionPublisher (subject); LedgerObserver; TransactionObserver, LowBalanceObserver; NotificationService | TransactionPublisher.java, LedgerObserver.java, TransactionObserver.java, LowBalanceObserver.java, NotificationService.java |
| Protection Proxy | An account must not be used without correct PIN and permission. | BankAccount (subject); Account (real subject); AccountProxy (proxy); Bank (client) | BankAccount.java, AccountProxy.java, Account.java |

## OOP pillars

| Pillar | Where it is applied |
|---|---|
| Encapsulation | Account keeps balance private. Only setBalance() writes it. |
| Inheritance | SavingsAccount, CurrentAccount and FixedDepositAccount extend Account. |
| Polymorphism | Each account type overrides withdraw(). Each command has its own execute() and undo(). |
| Abstraction | Abstract class Account; interfaces BankAccount, Transaction, LedgerObserver. |
