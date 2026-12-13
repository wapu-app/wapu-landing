import { ApiReference } from '@scalar/nextjs-api-reference'
import { scalarConfig, withWapuTopBar } from '../config'

export const GET = withWapuTopBar(ApiReference({
  ...scalarConfig,
  url: '/openapi.en.json',
}), 'en')
