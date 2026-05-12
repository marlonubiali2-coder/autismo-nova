'use client'

import { useCallback } from 'react'

export function useConversionTracking() {
  const trackInitiateCheckout = useCallback((planName: string, price: number, productId: string) => {
    // Track Meta Pixel InitiateCheckout Event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout', {
        value: price,
        currency: 'BRL',
        content_name: planName,
        content_type: 'product',
        content_id: productId,
      })
    }

    // Track Utmify InitiateCheckout Event
    if (typeof window !== 'undefined' && (window as any).utmify) {
      (window as any).utmify('track', 'initiate_checkout', {
        value: price,
        currency: 'BRL',
        product: planName,
      })
    }

    console.log('[v0] InitiateCheckout tracked:', { planName, price, productId })
  }, [])

  const trackConversion = useCallback((planName: string, price: number, productId: string) => {
    // Track Meta Pixel Purchase Event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Purchase', {
        value: price,
        currency: 'BRL',
        content_name: planName,
        content_type: 'product',
        content_id: productId,
      })
    }

    // Track Utmify Conversion Event
    if (typeof window !== 'undefined' && (window as any).utmify) {
      (window as any).utmify('track', 'purchase', {
        value: price,
        currency: 'BRL',
        product: planName,
      })
    }

    console.log('[v0] Conversion tracked:', { planName, price, productId })
  }, [])

  return { trackInitiateCheckout, trackConversion }
}
