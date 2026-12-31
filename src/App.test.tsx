import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test } from 'vitest'
import App from './App.tsx'

afterEach(cleanup)

test('counts clicks', async () => {
  render(<App />)

  await userEvent.click(screen.getByRole('button', { name: 'Count is 0' }))

  // getByRole throws when no such button is shown.
  screen.getByRole('button', { name: 'Count is 1' })
})

test('whispers the heading right below the shouted one', () => {
  render(<App />)

  const heading = screen.getByRole('heading', { name: 'COUNTER!' })

  const whispered = screen.getByText('counter...')

  expect(heading.nextElementSibling).toBe(whispered)
})
