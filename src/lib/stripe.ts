import Stripe from "stripe"

// Initialize Stripe - will work once environment variables are added
export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-12-18.acacia",
    })
  : null

// Stripe Price IDs (replace with your actual price IDs from Stripe Dashboard)
export const STRIPE_PRICES = {
  family_monthly: process.env.STRIPE_PRICE_FAMILY_MONTHLY_ID || "price_family_monthly",
  family_yearly: process.env.STRIPE_PRICE_FAMILY_YEARLY_ID || "price_family_yearly",
  pro_monthly: process.env.STRIPE_PRICE_PRO_MONTHLY_ID || "price_pro_monthly",
  pro_yearly: process.env.STRIPE_PRICE_PRO_YEARLY_ID || "price_pro_yearly",
}
