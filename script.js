const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbw7oA6Gx2ZpdSRQ7C-t1goxa0BUSvFC6An9YMaZS2Gybi56IbfLcZfn9FeCOmwkHYJm/exec";
let transactionCount = 0;

const billForm = document.getElementById('billForm');
const transactionCountElement = document.getElementById('TransactionCount');

transactionCountElement.textContent = transactionCount;

billForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('custName').value.trim();
    const usage = parseFloat(document.getElementById('consumption').value);
    const type = document.getElementById('custType').value;

    // Pricing logic
    let rate = 0;
    if (usage <= 20) { rate = 25.00; }
    else if (usage <= 40) { rate = 35.00; }
    else if (usage <= 60) { rate = 45.00; }
    else { rate = 60.00; }

    const amount = usage * rate;

    // Discount rules
    let discountRate = 0;
    if (type === 'Senior Citizen') { discountRate = 0.25; }
    else if (type === 'Solo Parent') { discountRate = 0.15; }

    const discount = amount * discountRate;
    const total = amount - discount;

    transactionCount += 1;
    transactionCountElement.textContent = transactionCount;

    // DOM
    document.getElementById('resName').textContent = name;
    document.getElementById('resType').textContent = type;
    document.getElementById('resUsage').textContent = usage.toFixed(2) + " m³";
    document.getElementById('resRate').textContent = "₱" + rate.toFixed(2) + "/m³";
    document.getElementById('resAmount').textContent = "₱" + amount.toFixed(2);
    document.getElementById('resDiscount').textContent = "-₱" + discount.toFixed(2);
    document.getElementById('resTotal').textContent = "₱" + total.toFixed(2);

    document.getElementById('noDataText').style.display = 'none';
    document.getElementById('billReceipt').style.display = 'block';

    sendToSheets(name, usage, type, rate, amount, discount, total);

    billForm.reset();
});

function sendToSheets(name, usage, type, rate, amount, discount, total) {

    const dataPayload = {
        customerName: name,
        waterConsumption: usage,
        customerType: type,
        rate: rate,
        amount: amount,
        discount: discount,
        totalBill: total
    };

    fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataPayload)
    });
}