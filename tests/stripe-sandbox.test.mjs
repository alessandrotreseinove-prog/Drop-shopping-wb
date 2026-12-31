import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FIXTURE,validateTestEnv,createTestCheckout,eventHandler} from '../sandbox/stripe-checkout.mjs';
const ref='11111111-2222-4333-8444-555555555555';
const id='cs_test_fixture';
const expected={id,reference:ref};
const session={id,livemode:false,client_reference_id:ref,metadata:{project:'drop-shopping',environment:'sandbox',fixture:'not_for_sale',reference:ref},currency:'eur',amount_total:100,payment_status:'paid'};
const mockEvent=(type='checkout.session.completed',data=session,live=false)=>({id:'evt_fixture',type,livemode:live,data:{object:data}});
const processEvent=(e)=>eventHandler({webhooks:{constructEvent:()=>e}},'fixture','signature','whsec_'+'fixture',expected);
test('requires explicit opt-in and test-only restricted credential',()=>{
 for(const env of [{},{DROP_STRIPE_SANDBOX:'yes',STRIPE_TEST_KEY:['rk','live','fixture'].join('_')},{DROP_STRIPE_SANDBOX:'no',STRIPE_TEST_KEY:['rk','test','fixture'].join('_')}])assert.throws(()=>validateTestEnv(env));
 assert.doesNotThrow(()=>validateTestEnv({DROP_STRIPE_SANDBOX:'yes',STRIPE_TEST_KEY:['rk','test','fixture'].join('_')}));
});
test('checkout uses fixed test amount, metadata, idempotency and no supplier effects',async()=>{
 let recorded;
 const stripe={checkout:{sessions:{create:async(a,b)=>{recorded={a,b};return {...session,url:'https://checkout.stripe.com/c/pay/cs_test_fixture'}}}}};
 const result=await createTestCheckout(stripe,{id:ref});
 assert.equal(recorded.a.line_items[0].price_data.unit_amount,FIXTURE.cents);
 assert.equal(recorded.a.line_items[0].quantity,1);
 assert.equal(recorded.a.metadata.fixture,'not_for_sale');
 assert.match(recorded.a.integration_identifier,/^drop-shopping-sandbox-[a-z]{8}$/);
 assert.equal(recorded.b.idempotencyKey,'drop-sandbox-'+ref);
 assert.equal('payment_method_types' in recorded.a,false);
 assert.equal(result.realMoney,false);assert.equal(result.supplierOrder,false);
});
test('rejects live or malformed checkout session',async()=>{
 for(const s of [{...session,livemode:true},{...session,id:'cs_live_fixture'},{...session,url:'https://example.invalid/'}]){
  await assert.rejects(createTestCheckout({checkout:{sessions:{create:async()=>s}}},{id:ref}));
 }
});
test('unverified webhook refuses to classify payment',()=>{
 assert.throws(()=>eventHandler({webhooks:{constructEvent(){throw Error('invalid signature')}}},'body','bad','whsec_'+'fixture',expected));
 assert.throws(()=>eventHandler({},'body','','whsec_'+'fixture',expected));
});
test('paid, pending, delayed success and failure are classified without fulfillment',()=>{
 for(const [e,status] of [[mockEvent(),'test_paid'],[mockEvent('checkout.session.completed',{...session,payment_status:'unpaid'}),'pending'],[mockEvent('checkout.session.async_payment_succeeded'),'test_paid'],[mockEvent('checkout.session.async_payment_failed'),'failed']]){
  assert.equal(processEvent(e).status,status);assert.equal(processEvent(e).supplierOrder,false);
 }
});
test('webhook rejects live and ignores wrong session, metadata, currency and total',()=>{
 assert.throws(()=>processEvent(mockEvent(undefined,session,true)));
 for(const s of [{...session,id:'cs_test_other'},{...session,metadata:{}},{...session,amount_total:1},{...session,currency:'usd'},{...session,livemode:true}])assert.equal(processEvent(mockEvent(undefined,s)).status,'ignored');
});
