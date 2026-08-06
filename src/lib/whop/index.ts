import Whop from '@whop/sdk'

export const whop = new Whop({
  apiKey: process.env.WHOP_API_KEY,
})

export const PLATFORM_COMPANY_ID = process.env.WHOP_COMPANY_ID!

type CreateCheckoutParams = {
  companyId: string
  price: number
  currency?: string
  planType: 'one_time' | 'renewal'
  metadata: Record<string, string>
  billingPeriodDays?: number
  productTitle?: string
  productDescription?: string
  productExternalId?: string
  applicationFeeAmount?: number
}

export async function createCheckout({
  companyId,
  price,
  currency = 'usd',
  planType,
  metadata,
  billingPeriodDays,
  productTitle,
  productDescription,
  productExternalId,
  applicationFeeAmount,
}: CreateCheckoutParams) {
  if (planType === 'renewal' && (!productTitle || !productExternalId)) {
    throw new Error(
      'productTitle and productExternalId are required when creating a renewal (recurring) checkout'
    )
  }

  const checkout = await whop.checkoutConfigurations.create({
    currency,
    account_id: companyId,
    plan: {
      initial_price: price,
      plan_type: planType,
      currency,
      ...(planType === 'renewal'
        ? {
            // Whop's `renewal` plans have two independent price fields -
            // `initial_price` (charged at signup) and `renewal_price`
            // (charged every billing_period thereafter). Leaving
            // renewal_price unset caused Whop to reject the whole plan
            // ("The plan must be $1.00") since it has no free-trial /
            // discounted-first-period use case here - both should just
            // be the same flat price.
            renewal_price: price,
            billing_period: billingPeriodDays ?? 30,
            product: {
              title: productTitle!,
              external_identifier: productExternalId!,
              ...(productDescription
                ? { description: productDescription }
                : {}),
            },
          }
        : {}),
      ...(applicationFeeAmount !== undefined
        ? { application_fee_amount: applicationFeeAmount }
        : {}),
    },
    metadata,
  })

  return {
    planId: checkout.plan?.id,
    checkoutUrl: `https://whop.com/checkout/${checkout.plan?.id}`,
  }
}

export async function verifyWebhook(rawBody: string, headers: Headers) {
  return whop.webhooks.unwrap(rawBody, {
    headers: Object.fromEntries(headers.entries()),
    key: process.env.WHOP_WEBHOOK_SECRET!,
  })
}