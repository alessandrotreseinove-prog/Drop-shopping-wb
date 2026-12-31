import {randomUUID, createHash} from 'node:crypto';

// Internal sandbox fixture, never a published product or a supplier order.
export const FIXTURE = Object.freeze({name:'Drop Shopping — PRUEBA, NO COMPRAR', cents:100, currency:'eur'});
export const API_VERSION = '2026-12-16.endive';
const returnOrigin = 'http://127.0.0.1:8788';
export function validateTestEnv(env) {
  if (env.DROP_STRIPE_SANDBOX !== 'yes' || !/^rk_test_[A-Za-z0-9_]+$/.test(env.STRIPE_TEST_KEY || '')) throw new Error('Sandbox disabled: explicit opt-in and restricted test key required.');
}
export async function makeTestClient(env=process.env) {
  validateTestEnv(env);
  const {default:Stripe} = await import('stripe');
  return new Stripe(env.STRIPE_TEST_KEY,{apiVersion:API_VERSION,maxNetworkRetries:2});
}
export async function createTestCheckout(stripe,{id=randomUUID()}={}) {
  if (!/^[a-f0-9-]{36}$/.test(id)) throw new Error('Invalid checkout reference.');
  const suffix=Array.from(createHash('sha256').update(id).digest().subarray(0,8),n=>String.fromCharCode(97+n%26)).join('');
  const metadata={project:'drop-shopping',environment:'sandbox',fixture:'not_for_sale',reference:id};
  const session=await stripe.checkout.sessions.create({
    mode:'payment',
    integration_identifier:'drop-shopping-sandbox-'+suffix,
    line_items:[{quantity:1,price_data:{currency:FIXTURE.currency,unit_amount:FIXTURE.cents,product_data:{name:FIXTURE.name}}}],
    metadata,client_reference_id:id,
    success_url:returnOrigin+'/public/?sandbox=success',
    cancel_url:returnOrigin+'/public/?sandbox=cancel'
  },{idempotencyKey:'drop-sandbox-'+id});
  if(session.livemode!==false || !/^cs_test_/.test(session.id||'') || !/^https:\/\/checkout\.stripe\.com\//.test(session.url||'')) throw new Error('Unexpected non-sandbox session.');
  return {id:session.id,url:session.url,reference:id,mode:'test',realMoney:false,supplierOrder:false};
}
export function eventHandler(stripe, rawBody, signature, signingSecret, expected) {
  if (typeof signingSecret!=='string' || !signingSecret.startsWith('whsec_') || !signature) throw new Error('Webhook verification required.');
  const event=stripe.webhooks.constructEvent(rawBody,signature,signingSecret);
  if(event.livemode!==false) throw new Error('Live event rejected.');
  if(!['checkout.session.completed','checkout.session.async_payment_succeeded','checkout.session.async_payment_failed'].includes(event.type))return {status:'ignored',supplierOrder:false};
  const session=event.data?.object;
  if(!expected?.id || !expected?.reference || session?.id!==expected.id || session.client_reference_id!==expected.reference || session.livemode!==false || session.metadata?.project!=='drop-shopping' || session.metadata?.environment!=='sandbox' || session.metadata?.fixture!=='not_for_sale' || session.metadata?.reference!==expected.reference || session.currency!==FIXTURE.currency || session.amount_total!==FIXTURE.cents) return {status:'ignored',supplierOrder:false};
  const status=event.type==='checkout.session.async_payment_failed'?'failed':session.payment_status==='paid'?'test_paid':'pending';
  // Pure status classification. Never creates, reserves or dispatches products.
  return {status,sessionId:session.id,eventId:event.id,supplierOrder:false,realMoney:false};
}
