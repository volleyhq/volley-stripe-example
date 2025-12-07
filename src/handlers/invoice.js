/**
 * Handle invoice.payment_succeeded event
 * 
 * This is called when an invoice payment succeeds.
 */
async function handleInvoicePaymentSucceeded(invoice) {
  console.log('💰 Invoice payment succeeded!');
  console.log('   Invoice ID:', invoice.id);
  console.log('   Customer:', invoice.customer);
  console.log('   Amount:', invoice.amount_paid / 100, invoice.currency.toUpperCase());
  
  // Your business logic here:
  // - Update subscription status
  // - Send invoice receipt
  // - Grant access to paid features
  // etc.
  
  // Example: Activate subscription
  // await activateSubscription(invoice.subscription);
  
  // Example: Send invoice receipt
  // await sendInvoiceReceipt(invoice.customer_email, invoice);
}

module.exports = {
  handleInvoicePaymentSucceeded
};

