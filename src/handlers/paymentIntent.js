/**
 * Handle payment_intent.succeeded event
 * 
 * This is called when a payment intent succeeds.
 * Use this to update your database, send confirmation emails, etc.
 */
async function handlePaymentIntentSucceeded(paymentIntent) {
  console.log('✅ Payment succeeded!');
  console.log('   Payment Intent ID:', paymentIntent.id);
  console.log('   Amount:', paymentIntent.amount / 100, paymentIntent.currency.toUpperCase());
  console.log('   Customer:', paymentIntent.customer);
  
  // Your business logic here:
  // - Update database
  // - Send confirmation email
  // - Update order status
  // - Trigger fulfillment process
  // etc.
  
  // Example: Update order status in database
  // await updateOrderStatus(paymentIntent.metadata.order_id, 'paid');
  
  // Example: Send confirmation email
  // await sendConfirmationEmail(paymentIntent.customer);
}

module.exports = {
  handlePaymentIntentSucceeded
};

