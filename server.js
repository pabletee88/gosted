// Minimal Express server for static hosting + Stripe Checkout integration
// Usage:
//   1) npm install
//   2) Set env STRIPE_SECRET_KEY and (optional) STRIPE_COUPON_UNSEEN, PORT
//   3) npm start

const express = require('express');
const path = require('path');
const cors = require('cors');
const Stripe = require('stripe');

const app = express();
const PORT = process.env.PORT || 4242;

// Stripe client (requires env var)
const stripeSecret = process.env.STRIPE_SECRET_KEY;
if (!stripeSecret) {
  console.warn('[server] STRIPE_SECRET_KEY not set. API routes will fail until you configure it.');
}
const stripe = stripeSecret ? new Stripe(stripeSecret) : null;

// Body parsers: raw for webhook, json for the rest
app.use('/api/stripe/webhook', express.raw({ type: 'application/json' }));
app.use(express.json());
app.use(cors());

// Serve static files from project root
const staticDir = path.join(__dirname);
app.use(express.static(staticDir, { index: 'home.html' }));

// Trusted catalog with server-side prices (cents)
const catalog = {
  'stay-unseen-tee':   { name: 'Stay Unseen Tee',    amount: 1500 },
  'stay-unseen-hoodie':{ name: 'Stay Unseen Hoodie', amount: 2500 },
  'stay-unseen-zipper':{ name: 'Stay Unseen Zipper', amount: 5500 }
};

function shippingAmountCents(country /* string */) {
  return (String(country || '').toUpperCase() === 'ES') ? 300 : 500; // 3€ ES, 5€ resto
}

app.post('/api/create-checkout-session', async (req, res) => {
  try {
    if (!stripe) throw new Error('Stripe no configurado (falta STRIPE_SECRET_KEY)');

    const {
      items = [],
      country = 'ES',
      // currency ignored: usamos EUR fijo por simplicidad
      coupon = '',
      contactPreference = 'any',
      phone = {},
      shippingMethod = 'standard'
    } = req.body || {};

    if (!Array.isArray(items) || items.length === 0) throw new Error('Carrito vacío');

    const line_items = items.map(({ id, quantity = 1, size }) => {
      const p = catalog[id];
      if (!p) throw new Error(`Producto inválido: ${id}`);
      return {
        price_data: {
          currency: 'eur',
          product_data: { name: `${p.name}${size ? ' · Talla ' + size : ''}` },
          unit_amount: p.amount
        },
        quantity: Math.max(1, parseInt(quantity, 10) || 1)
      };
    });

    const shipping_options = [{
      shipping_rate_data: {
        display_name: 'Estándar (5-7 días)',
        type: 'fixed_amount',
        fixed_amount: { amount: shippingAmountCents(country), currency: 'eur' },
        delivery_estimate: { minimum: { unit: 'business_day', value: 5 }, maximum: { unit: 'business_day', value: 7 } }
      }
    }];

    const discounts = [];
    if (coupon && coupon.toLowerCase() === 'unseen' && process.env.STRIPE_COUPON_UNSEEN) {
      discounts.push({ coupon: process.env.STRIPE_COUPON_UNSEEN });
    }

    const baseUrl = (req.headers.origin) || (`http://${req.headers.host}`);

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      discounts: discounts.length ? discounts : undefined,
      shipping_address_collection: { allowed_countries: ['ES','PT','FR','DE','IT','GB','US','CA','NL','BE','IE'] },
      phone_number_collection: { enabled: true },
      shipping_options,
      success_url: `${baseUrl}/home.html?success=1`,
      cancel_url: `${baseUrl}/checkout.html?canceled=1`,
      metadata: {
        contactPreference,
        phone: `${phone?.prefix || ''} ${phone?.number || ''}`.trim(),
        country,
        shippingMethod
      }
    });

    return res.json({ id: session.id });
  } catch (err) {
    console.error('[create-checkout-session] Error:', err);
    return res.status(400).json({ error: { message: err.message } });
  }
});

// Webhook (opcional, para fulfilment)
app.post('/api/stripe/webhook', (req, res) => {
  try {
    if (!stripe) throw new Error('Stripe no configurado');
    const sig = req.headers['stripe-signature'];
    const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!whSecret) throw new Error('STRIPE_WEBHOOK_SECRET no definido');

    const event = stripe.webhooks.constructEvent(req.body, sig, whSecret);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      console.log('[webhook] checkout.session.completed', {
        id: session.id,
        amount_total: session.amount_total,
        metadata: session.metadata
      });
      // TODO: crear pedido en DB, enviar email, etc.
    }
    return res.sendStatus(200);
  } catch (err) {
    console.error('[webhook] Error:', err);
    return res.sendStatus(400);
  }
});

app.listen(PORT, () => {
  console.log(`[server] http://localhost:${PORT}`);
});
