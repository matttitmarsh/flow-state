import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { routeTree } from '../routeTree.gen'

function renderWithRouter(path: string = '/') {
  const memoryHistory = createMemoryHistory({ initialEntries: [path] })
  const router = createRouter({ routeTree, history: memoryHistory })
  render(<RouterProvider router={router} />)
}

describe('Root route', () => {
  it('renders the index page heading', async () => {
    renderWithRouter('/')
    const heading = await screen.findByRole('heading', { name: 'flow-state' })
    expect(heading).toBeInTheDocument()
  })
})
