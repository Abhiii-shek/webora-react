import { Fragment } from 'react'

const words = ['Online stores', 'Portfolios', 'Restaurants', 'Clinics', 'Startups', 'Events']

export default function Marquee() {
  return (
    <div className="marq" aria-hidden="true">
      <div>
        {Array.from({ length: 4 }, () => words).flat().map((w, i) => (
          <Fragment key={i}><em>{w}</em><i>✦</i></Fragment>
        ))}
      </div>
    </div>
  )
}
