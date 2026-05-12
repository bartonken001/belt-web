import { NextRequest, NextResponse } from 'next/server'

// Stripe integration
// To enable real payments:
// 1. npm install stripe
// 2. Set STRIPE_SECRET_KEY in your .env.local
// 3. Set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY in .env.local
// 4. Update the price_ids with your actual Stripe Price IDs

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY

export async function POST(req: NextRequest) {
  try {
    const { items, info, total } = await req.json()

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    // If Stripe key is configured, use real Stripe checkout
    if (STRIPE_SECRET_KEY) {
      const stripe = require('stripe')(STRIPE_SECRET_KEY)

      const line_items = items.map((item: any) => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.title,
            images: item.image ? [item.image] : [],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      }))

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items,
        mode: 'payment',
        success_url: `${req.headers.get('origin')}/cart?success=1`,
        cancel_url: `${req.headers.get('origin')}/cart?canceled=1`,
        metadata: {
          customer_email: info.email,
          customer_name: info.name,
          shipping_address: info.address,
          shipping_city: info.city,
          shipping_zip: info.zip,
          shipping_country: info.country,
        },
      })

      return NextResponse.json({ url: session.url })
    }

    // Demo mode: simulate successful checkout
    return NextResponse.json({
      success: true,
      message: 'Demo mode - no Stripe key configured',
      order_total: total,
      order_id: 'DEMO-' + Date.now(),
    })
  } catch (e: any) {
    console.error('Checkout error:', e)
    return NextResponse.json({ error: e.message || 'Checkout failed' }, { status: 500 })
  }
}
