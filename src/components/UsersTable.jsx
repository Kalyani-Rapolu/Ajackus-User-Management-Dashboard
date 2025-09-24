import React, { useMemo, useState } from 'react'
import Pagination from './Pagination'

export default function UsersTable({ users, loading, onEdit, onDelete }) {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)
  const [sortBy, setSortBy] = useState({ field: 'id', dir: 'asc' })
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let arr = users
    if (q) {
      arr = arr.filter(u => (
        String(u.id).includes(q) ||
        u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
      ))
    }

    arr = [...arr].sort((a, b) => {
      const f = sortBy.field
      let av = a[f]
      let bv = b[f]
      if (typeof av === 'string') av = av.toLowerCase()
      if (typeof bv === 'string') bv = bv.toLowerCase()
      if (av < bv) return sortBy.dir === 'asc' ? -1 : 1
      if (av > bv) return sortBy.dir === 'asc' ? 1 : -1
      return 0
    })

    return arr
  }, [users, search, sortBy])

  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / perPage))
  const sliceStart = (page - 1) * perPage
  const pageItems = filtered.slice(sliceStart, sliceStart + perPage)

  function toggleSort(field) {
    setSortBy(prev => prev.field === field ? { ...prev, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { field, dir: 'asc' })
  }

  return (
    <div className="users-table card">
      <div className="table-controls">
        <div>
          <label>Search: <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Type to search" /></label>
        </div>
        <div>
          <label>Per page:
            <select value={perPage} onChange={e => { setPerPage(Number(e.target.value)); setPage(1) }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </label>
        </div>
      </div>

      {loading ? <div className="loading">Loading...</div> : (
        <table>
          <thead>
            <tr>
              <th onClick={() => toggleSort('id')}>ID</th>
              <th onClick={() => toggleSort('firstName')}>First Name</th>
              <th onClick={() => toggleSort('lastName')}>Last Name</th>
              <th onClick={() => toggleSort('email')}>Email</th>
              <th onClick={() => toggleSort('department')}>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 && (
              <tr><td colSpan={6}>No users found.</td></tr>
            )}
            {pageItems.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.firstName}</td>
                <td>{u.lastName}</td>
                <td>{u.email}</td>
                <td>{u.department}</td>
                <td>
                  <button onClick={() => onEdit(u)}>Edit</button>
                  <button onClick={() => { if (confirm('Delete user?')) onDelete(u.id) }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Pagination
        page={page}
        pages={pages}
        onPage={setPage}
      />
    </div>
  )
}
