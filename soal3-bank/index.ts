// Class for transaction details
// This class will handle the details of each transaction made on the account
class Transaction {
  private timestamp: Date;

  constructor(
    public transactionType: string,
    public amount: number,
    public balance: number,
    public description: string = ""
  ) {
    this.timestamp = new Date();
  }

  public toString(): string {
    const formattedDate = this.timestamp.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric'
    });
    const formattedTime = this.timestamp.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    return `📅 ${formattedDate} ${formattedTime} | 💳 ${this.transactionType} | 💰 Rp ${this.amount.toLocaleString('id-ID')} | 💼 Balance: Rp ${this.balance.toLocaleString('id-ID')}${this.description ? ` | 📝 ${this.description}` : ''}`;
  }
}


// Class for bank account
class Account {
  private transactions: Transaction[] = []; // Array for storing transactions

  constructor(
    public accountNumber: string,
    public ownerName: string,
    private balance: number = 0.0
  ) {
    console.log(
      `Generate account for ${this.ownerName} (Account number: ${this.accountNumber}) with initial balance Rp ${this.balance}`
    );
  }

  // Method for deposit
  public deposit(amount: number): void {
    if (amount <= 0) {
      console.error("Nominal deposit must be greater than 0.");
      return;
    }
    this.balance += amount;
    const transaction = new Transaction("Deposit", amount, this.balance);
    this.transactions.push(transaction);
    console.log(
      `Deposit Rp ${amount} successful. Remaining balance: Rp ${this.balance}`
    );
  }

  // Method for withdrawal
  public withdraw(amount: number): void {
    if (amount <= 0) {
      console.error("Nominal withdrawal must be greater than 0.");
      return;
    }
    if (amount > this.balance) {
      console.error("Insufficient balance for withdrawal.");
      return;
    }
    this.balance -= amount;
    const transaction = new Transaction("Withdrawal", amount, this.balance);
    this.transactions.push(transaction);
    console.log(
      `Withdrawal Rp ${amount} successful. Remaining balance: Rp ${this.balance}`
    );
  }

  // Method for transfer to another account
  public transfer(targetAccount: Account, amount: number): void {
    if (amount <= 0) {
      console.error("Nominal transfer must be greater than 0.");
      return;
    }
    if (amount > this.balance) {
      console.error("Insufficient balance for transfer.");
      return;
    }

    // Kurangi saldo akun pengirim
    this.balance -= amount;
    const outgoingTransaction = new Transaction(
      "Transfer Out",
      amount,
      this.balance,
      `to account ${targetAccount.ownerName}`
    );
    this.transactions.push(outgoingTransaction);

    // Add balance to the recipient account
    targetAccount.receiveTransfer(this.accountNumber, amount);

    console.log(
      `Transfer Rp ${amount} to account ${targetAccount.ownerName} successful. Remaining balance: Rp ${this.balance}`
    );
  }

  // Method for receiving transfer
  private receiveTransfer(sourceAccountNumber: string, amount: number): void {
    this.balance += amount;
    const incomingTransaction = new Transaction(
      "Transfer In",
      amount,
      this.balance,
      `From account ${sourceAccountNumber}`
    );
    this.transactions.push(incomingTransaction);
  }

  // Current balance
  public getBalance(): void {
    console.log(`Current balance ${this.accountNumber}: Rp ${this.balance}`);
  }

  // Transactions history
  public getTransactionHistory(): void {
    console.log(`\nTransactions history ${this.accountNumber} (${this.ownerName}):`);

    this.transactions.forEach((transaction) =>
      console.log(transaction.toString())
    );
  }
}

// Main function to demonstrate the functionality
const main = () => {
  // Generate accounts
  console.log("Generating accounts... 🔄");
  const account1 = new Account("123456", "Faisal", 10000000);
  const account2 = new Account("654321", "Levi", 500000);
  console.log('-----------');
  console.log("Successfully created accounts. ✅\n");

  // Perform transactions on Faisal's account
  console.log('Faisal will perform some transactions: 💳');
  account1.deposit(200000);
  account1.withdraw(150000);
  account1.transfer(account2, 300000);
  console.log('-----------');
  console.log(`Faisal's transactions completed. ✅\n`);

  // Display Faisal's account balance and transactions
  console.log('Showing Faisal\'s account balance and transactions: 📊');
  account1.getBalance();
  account1.getTransactionHistory();

  // Display Levi's account balance and transactions);
  console.log('\nShowing Levi\'s account balance and transactions: 📊');
  account2.getBalance();
  account2.getTransactionHistory();
};

main();