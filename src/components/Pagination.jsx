import React from 'react'

export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null
  const items = []
  for (let i = 1; i <= pages; i++) items.push(i)
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => onPage(page - 1)}>Prev</button>
      {items.map(i => (
        <button key={i} className={i === page ? 'active' : ''} onClick={() => onPage(i)}>{i}</button>
      ))}
      <button disabled={page === pages} onClick={() => onPage(page + 1)}>Next</button>
    </div>
  )
}
