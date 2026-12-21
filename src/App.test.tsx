import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { test } from 'vitest'
import App from './App.tsx'

test('counts clicks', async () => {
  render(<App />)

  await userEvent.click(screen.getByRole('button', { name: 'Count is 0' }))

  // getByRole throws when no such button is shown.
  screen.getByRole('button', { name: 'Count is 1' })
})
