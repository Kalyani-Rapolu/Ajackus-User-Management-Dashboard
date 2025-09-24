import React, { useEffect, useState } from 'react'
import { validateEmail } from '../utils/validators'

export default function UserForm({ open, onClose, onSubmit, initialData, onUpdate }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('Engineering')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setFirstName(initialData.firstName || '')
      setLastName(initialData.lastName || '')
      setEmail(initialData.email || '')
      setDepartment(initialData.department || 'Engineering')
    } else {
      setFirstName('')
      setLastName('')
      setEmail('')
      setDepartment('Engineering')
    }
  }, [initialData, open])

  if (!open) return null

  function validate() {
    const e = {}
    if (!firstName.trim()) e.firstName = 'Required'
    if (!lastName.trim()) e.lastName = 'Required'
    if (!email.trim()) e.email = 'Required'
    else if (!validateEmail(email)) e.email = 'Invalid email'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    if (!validate()) return

    const payload = { firstName, lastName, email, department }
    try {
      if (initialData && initialData.id) {
        await onUpdate(initialData.id, payload)
      } else {
        await onSubmit(payload)
      }
      onClose()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="modal">
      <form className="modal-content" onSubmit={handleSubmit}>
        <h3>{initialData ? 'Edit User' : 'Add User'}</h3>
        <label>First Name
          <input value={firstName} onChange={e => setFirstName(e.target.value)} />
          {errors.firstName && <div className="field-error">{errors.firstName}</div>}
        </label>
        <label>Last Name
          <input value={lastName} onChange={e => setLastName(e.target.value)} />
          {errors.lastName && <div className="field-error">{errors.lastName}</div>}
        </label>
        <label>Email
          <input value={email} onChange={e => setEmail(e.target.value)} />
          {errors.email && <div className="field-error">{errors.email}</div>}
        </label>
        <label>Department
          <select value={department} onChange={e => setDepartment(e.target.value)}>
            <option>Engineering</option>
            <option>HR</option>
            <option>Finance</option>
            <option>Sales</option>
            <option>Marketing</option>
          </select>
        </label>

        <div className="modal-actions">
          <button type="submit">Save</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
