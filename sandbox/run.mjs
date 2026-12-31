import {makeTestClient,createTestCheckout} from './stripe-checkout.mjs';
try {
  const stripe=await makeTestClient();
  console.log(JSON.stringify(await createTestCheckout(stripe),null,2));
} catch {
  // Never print Stripe exceptions, request headers, or secrets.
  console.error('Test checkout not created. Check opt-in, restricted credentials, Stripe SDK, account permissions and connection.');
  process.exitCode=1;
}
