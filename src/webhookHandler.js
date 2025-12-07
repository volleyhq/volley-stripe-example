const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { handlePaymentIntentSucceeded } = require('./handlers/paymentIntent');
const { handleCustomerCreated } = require('./handlers/customer');
const { handleInvoicePaymentSucceeded } = require('./handlers/invoice');

const router = express.Router();

/**
 * Stripe webhook endpoint
 * 
 * This endpoint receives webhooks from Stripe via Volley.
 * Volley forwards the webhooks to this local endpoint when using:
 *   volley listen --source YOUR_INGESTION_ID --forward-to http://localhost:3000/webhooks/stripe
 */
router.post('/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    // Verify webhook signature
    // Note: In production, always verify signatures!
    if (process.env.STRIPE_WEBHOOK_SECRET) {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } else {
      // For local development without signature verification
      event = JSON.parse(req.body.toString());
      console.warn('⚠️  Webhook signature verification disabled. Set STRIPE_WEBHOOK_SECRET in production!');
    }
  } catch (err) {
    console.error('❌ Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  console.log(`📨 Received webhook: ${event.type} (ID: ${event.id})`);

  // Handle the event
  try {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentIntentSucceeded(event.data.object);
        break;
      
      case 'customer.created':
        await handleCustomerCreated(event.data.object);
        break;
      
      case 'invoice.payment_succeeded':
        await handleInvoicePaymentSucceeded(event.data.object);
        break;
      
      default:
        console.log(`ℹ️  Unhandled event type: ${event.type}`);
    }

    // Return a response to acknowledge receipt
    res.json({ received: true, event_type: event.type });
  } catch (error) {
    console.error('❌ Error handling webhook:', error);
    res.status(500).json({ error: 'Failed to process webhook' });
  }
});

module.exports = router;

