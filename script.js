function calculateInvoice() {
    
    const amountFields = document.querySelectorAll('.amount-field');
    let subtotal = 0;

    amountFields.forEach(field => {
        const entryValue = parseFloat(field.value);
        if (!isNaN(entryValue)) {
            subtotal += entryValue;
        }
    });

    
    const taxRatePercent = parseFloat(document.getElementById('taxRate').value) || 0;
    const otherCosts = parseFloat(document.getElementById('otherCosts').value) || 0;

    
    const absoluteTaxValue = subtotal * (taxRatePercent / 100);
    const compiledTotalCost = subtotal + absoluteTaxValue + otherCosts;

    
    document.getElementById('subtotal').value = formatToCurrency(subtotal);
    document.getElementById('totalCost').value = formatToCurrency(compiledTotalCost);
}


function formatToCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}


window.onload = calculateInvoice;