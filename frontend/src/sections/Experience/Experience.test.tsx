import { render, screen, within } from '@testing-library/react'
import { Experience } from './Experience'
import { roles } from '../../data/experience'
import { rolesNewestFirst } from '../../data/select'

describe('Experience', () => {
  it('lists every role', () => {
    render(<Experience />)
    for (const role of roles) {
      expect(screen.getByText(new RegExp(role.company))).toBeInTheDocument()
    }
  })

  it('puts the current role first', () => {
    render(<Experience />)
    const items = screen.getAllByTestId('role-row')
    expect(items[0]).toHaveTextContent('Kryla Nadii')
  })

  it('runs newest to oldest', () => {
    render(<Experience />)
    const rendered = screen.getAllByTestId('role-row')
    const expected = rolesNewestFirst()

    expect(rendered).toHaveLength(expected.length)
    rendered.forEach((row, index) => {
      expect(row).toHaveTextContent(expected[index].company)
    })
  })

  it('formats the newest role period accurately', () => {
    render(<Experience />)
    expect(screen.getByText(/Jul 2026 — Sep 2026/)).toBeInTheDocument()
  })

  it('shows every highlight of every role without asking the reader to open anything', () => {
    render(<Experience />)

    const rows = screen.getAllByTestId('role-row')
    rolesNewestFirst().forEach((role, index) => {
      const row = rows[index]
      expect(within(row).getByText(role.summary)).toBeVisible()
      for (const highlight of role.highlights) {
        expect(within(row).getByText(highlight)).toBeVisible()
      }
    })
  })

  it('names the stack each role was built with', () => {
    render(<Experience />)
    const rows = screen.getAllByTestId('role-row')

    rolesNewestFirst().forEach((role, index) => {
      for (const item of role.stack) {
        expect(within(rows[index]).getByText(item)).toBeInTheDocument()
      }
    })
  })

  it('heads each card with the job title, not the company', () => {
    render(<Experience />)
    const rows = screen.getAllByTestId('role-row')

    rolesNewestFirst().forEach((role, index) => {
      expect(
        within(rows[index]).getByRole('heading', { level: 3, name: role.title })
      ).toBeInTheDocument()
    })
  })
  it('keeps the section title inside the intro that stays on screen', () => {
    render(<Experience />)

    const title = screen.getByRole('heading', { level: 2, name: 'Professional Experience' })
    expect(title.closest('.xp__intro')).not.toBeNull()
  })
})
