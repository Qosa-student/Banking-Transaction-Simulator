const account = {
  balance: 1000
};

function checkBalance() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (account.balance >= 0) {
        resolve(account.balance);
      } else {
        reject('Error: Unable to retrieve balance.');
      }
    }, 500);
  });
}

function deductAmount(amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (account.balance >= amount) {
        account.balance -= amount;
        resolve('Amount deducted successfully.');
      } else {
        reject('Error: Insufficient funds.');
      }
    }, 500);
  });
}

function confirmTransaction() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Transaction confirmed.');
    }, 500);
  });
}

function transferMoney(transferAmount) {
  return checkBalance()
    .then(balance => {
      return deductAmount(transferAmount);
    })
    .then(deductionMessage => {
      return confirmTransaction();
    })
    .then(confirmationMessage => {
      return 'Transaction complete.';
    })
    .catch(error => {
      throw new Error(error);
    });
}

console.log('--- Attempting a successful transfer of $500 ---');
transferMoney(500)
  .then(message => {
    console.log(`SUCCESS: ${message}`);
  })
  .catch(error => {
    console.log(`FAILURE: ${error.message}`);
  });

setTimeout(() => {
  console.log('\n--- Attempting a failed transfer of $800 (insufficient funds) ---');
  transferMoney(800)
    .then(message => {
      console.log(`SUCCESS: ${message}`);
    })
    .catch(error => {
      console.log(`FAILURE: ${error.message}`);
    });
}, 3000);