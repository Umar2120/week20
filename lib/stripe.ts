import Stripe from 'stripe';
import { Invoice } from './data';

const stripeSecret = process.env.STRIPE_SECRET_KEY || '';
export const stripe = new Stripe(stripeSecret, { apiVersion: '2022-11-15' });

export function buildCheckoutSession(invoice: Invoice) {
  return stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: invoice.description,
            description: `Invoice ${invoice.id}`,
          },
          unit_amount: invoice.amount * 100,
        },
        quantity: 1,
      },
    ],
    metadata: {
      invoiceId: invoice.id,
      clientEmail: invoice.clientEmail,
    },
    billing_address_collection: 'auto',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/client/payment/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/client/dashboard`,
  });
}
