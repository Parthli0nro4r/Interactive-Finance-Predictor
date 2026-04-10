document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('financeForm');
    const resultBox = document.getElementById('result');
  
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
  
      // Get form values
      const ticker = document.getElementById('ticker').value.trim();
      const amount = parseFloat(document.getElementById('amount').value);
      const duration = parseInt(document.getElementById('duration').value);
  
      // Basic validation
      if (!ticker || isNaN(amount) || isNaN(duration)) {
        resultBox.innerHTML = '❌ Please fill in all fields correctly.';
        return;
      }
  
      try {
        // Send POST request to backend
        const response = await fetch('http://localhost:5000/predict', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ ticker, amount, duration })
        });
  
        const data = await response.json();
  
        if (response.ok) {
          resultBox.innerHTML = `
            ✅ <strong>Prediction Result:</strong><br>
            Predicted Value: <strong>${data.predicted_value}</strong><br>
            Investment Suggestion: <em>${data.suggestion}</em>
          `;
        } else {
          resultBox.innerHTML = `❌ Error: ${data.error || 'Unknown error occurred.'}`;
        }
      } catch (error) {
        resultBox.innerHTML = `❌ Network error: ${error.message}`;
      }
    });
  });
  