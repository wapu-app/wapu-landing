import { ApiReference } from '@scalar/nextjs-api-reference'
import { scalarConfig, withBackToWapu } from '../config'

export const GET = withBackToWapu(ApiReference({
  ...scalarConfig,
  url: '/openapi.en.json',
}), '← Back to Wapu')
