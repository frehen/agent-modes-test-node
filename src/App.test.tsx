import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import App from './App.tsx'

test('counts clicks', async () => {
  render(<App />)

  await userEvent.click(screen.getByRole('button', { name: 'Count is 0' }))

  expect(screen.getByRole('button', { name: 'Count is 1' })).toBeDefined()
})
