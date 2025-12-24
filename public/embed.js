(function() {
  console.log("Vibepe Embed Script Loaded");

  window.Vibepe = {
    pay: function(options) {
      console.log("Vibepe.pay called with:", options);
      
      const { username, amount, currency, product } = options;
      
      // In a real implementation, this would open an iframe
      // For now, we'll alert to simulate the modal trigger
      alert(`[Vibepe Mock] Opening payment for @${username}: ${currency} ${amount} (${product})`);
      
      return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Vibepe Payment Success");
            resolve({ status: 'success', transactionId: 'tx_mock_123' });
        }, 2000);
      });
    }
  };
})();
