import React, { useState } from 'react'

export default function FilterModal({ open, onClose, users, setUsers }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')

  if (!open) return null

  function applyFilters() {
    const filtered = users.filter(u => (
      (firstName ? u.firstName.toLowerCase().includes(firstName.toLowerCase()) : true) &&
      (lastName ? u.lastName.toLowerCase().includes(lastName.toLowerCase()) : true) &&
      (email ? u.email.toLowerCase().includes(email.toLowerCase()) : true) &&
      (department ? u.department.toLowerCase().includes(department.toLowerCase()) : true)
    ))
    setUsers(filtered)
    onClose()
  }

  function reset() {
    // simple approach - reload original list by reloading page
    window.location.reload()
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Filter Users</h3>
        <label>First Name <input value={firstName} onChange={e => setFirstName(e.target.value)} /></label>
        <label>Last Name <input value={lastName} onChange={e => setLastName(e.target.value)} /></label>
        <label>Email <input value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Department <input value={department} onChange={e => setDepartment(e.target.value)} /></label>

        <div className="modal-actions">
          <button onClick={applyFilters}>Apply</button>
          <button onClick={reset}>Reset</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}
