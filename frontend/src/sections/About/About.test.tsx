import { render, screen, within } from '@testing-library/react'
import { About } from './About'
import { profile } from '../../data/profile'

describe('About', () => {
  it('opens with the one-line intro and carries the full lede', () => {
    render(<About />)
    expect(screen.getByText(profile.intro)).toBeInTheDocument()
    expect(screen.getByText(profile.lede)).toBeInTheDocument()
  })

  it('states the English level and work permit, because recruiters look for them', () => {
    render(<About />)
    expect(screen.getByText(/Professional Working \(B2\+\)/)).toBeInTheDocument()
    expect(screen.getByText(/Germany §24/)).toBeInTheDocument()
  })

  it('states her current location in Germany', () => {
    render(<About />)
    expect(screen.getByText(new RegExp(profile.location, 'i'))).toBeInTheDocument()
  })

  it('lists both schools, each as its own item', () => {
    render(<About />)

    const education = screen.getByRole('region', { name: 'Education' })
    const items = within(education).getAllByRole('listitem')
    expect(items).toHaveLength(profile.education.length)

    profile.education.forEach((item, index) => {
      expect(items[index]).toHaveTextContent(item.school)
      expect(items[index]).toHaveTextContent(item.degree)
      expect(items[index]).toHaveTextContent(item.years)
    })
  })

  it('ends with the strip of tools', () => {
    render(<About />)
    expect(screen.getByTestId('tool-marquee')).toBeInTheDocument()
  })
})
