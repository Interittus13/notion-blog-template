import { BetaAnalyticsDataClient } from '@google-analytics/data'
import path from 'path'
import fs from 'fs'

/**
 * GA4 Data API Client Initialization
 */

export const propertyId = process.env.GA_PROPERTY_ID
const serviceAccountKey = process.env.GA_SERVICE_ACCOUNT_KEY
const keyFilePath = path.join(process.cwd(), 'interittus-GA-key.json')

let analyticsDataClient: BetaAnalyticsDataClient | null = null

if (fs.existsSync(keyFilePath)) {
  analyticsDataClient = new BetaAnalyticsDataClient({ keyFilename: keyFilePath })
} else if (serviceAccountKey) {
  try {
    analyticsDataClient = new BetaAnalyticsDataClient({
      credentials: JSON.parse(serviceAccountKey),
    })
  } catch {
    // Invalid JSON — leave client as null
  }
}

export { analyticsDataClient }
