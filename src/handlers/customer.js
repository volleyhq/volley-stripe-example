/**
 * Handle customer.created event
 * 
 * This is called when a new customer is created in Stripe.
 */
async function handleCustomerCreated(customer) {
  console.log('👤 Customer created!');
  console.log('   Customer ID:', customer.id);
  console.log('   Email:', customer.email);
  console.log('   Name:', customer.name);
  
  // Your business logic here:
  // - Create customer record in your database
  // - Send welcome email
  // - Set up customer account
  // etc.
  
  // Example: Create customer in your database
  // await createCustomer({
  //   stripe_customer_id: customer.id,
  //   email: customer.email,
  //   name: customer.name
  // });
}

module.exports = {
  handleCustomerCreated
};

