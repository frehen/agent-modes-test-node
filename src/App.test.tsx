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

test('stops counting at the maximum of 10', async () => {
  render(<App />)

  const button = screen.getByRole('button', { name: 'Count is 0' })
  for (let i = 0; i < 11; i++) await userEvent.click(button)

  screen.getByRole('button', { name: 'Count is 10' })
})
