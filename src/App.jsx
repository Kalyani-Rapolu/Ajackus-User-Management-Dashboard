import React, { useEffect, useState } from 'react'
import UsersTable from './components/UsersTable'
import UserForm from './components/UserForm'
import FilterModal from './components/FilterModal'
import usersApi from './api/usersApi'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // UI state
  const [editingUser, setEditingUser] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)

  useEffect(() => {
    fetchUsers()
  }, [])

  async function fetchUsers() {
    try {
      setLoading(true)
      setError(null)
      const data = await usersApi.getAll()
      // add a department field (random sample) since JSONPlaceholder users don't have one
      const departments = ['Engineering', 'HR', 'Finance', 'Sales', 'Marketing']
      const enhanced = data.map(u => ({
        id: u.id,
        firstName: (u.name || '').split(' ')[0] || u.name,
        lastName: (u.name || '').split(' ').slice(1).join(' ') || '-',
        email: u.email,
        department: departments[u.id % departments.length],
      }))
      setUsers(enhanced)
    } catch (err) {
      setError('Failed to fetch users. ' + (err.message || ''))
    } finally {
      setLoading(false)
    }
  }

  // Add user
  async function handleAdd(newUser) {
    try {
      setError(null)
      // Optimistic UI: assign a temporary id
      const tempId = Date.now()
      const userToAdd = { ...newUser, id: tempId }
      setUsers(prev => [userToAdd, ...prev])
      // send POST to API (simulated success)
      await usersApi.create(newUser)
    } catch (err) {
      setError('Failed to add user. ' + (err.message || ''))
    }
  }

  // Edit user
  async function handleUpdate(id, updated) {
    try {
      setError(null)
      setUsers(prev => prev.map(u => (u.id === id ? { ...u, ...updated } : u)))
      await usersApi.update(id, updated)
    } catch (err) {
      setError('Failed to update user. ' + (err.message || ''))
    }
  }

  // Delete
  async function handleDelete(id) {
    try {
      setError(null)
      setUsers(prev => prev.filter(u => u.id !== id))
      await usersApi.remove(id)
    } catch (err) {
      setError('Failed to delete user. ' + (err.message || ''))
    }
  }

  return (
    <div className="app-container">
      <header>
        <h1>User Management Dashboard</h1>
        <div className="controls">
          <button onClick={() => { setEditingUser(null); setShowForm(true) }}>Add User</button>
          <button onClick={() => setFilterOpen(true)}>Filter / Search</button>
        </div>
      </header>

      <main>
        {error && <div className="error">{error}</div>}
        <UserForm
          open={showForm}
          onClose={() => setShowForm(false)}
          onSubmit={handleAdd}
          initialData={editingUser}
          onUpdate={handleUpdate}
        />

        <UsersTable
          users={users}
          loading={loading}
          onEdit={(u) => { setEditingUser(u); setShowForm(true) }}
          onDelete={handleDelete}
        />

        <FilterModal
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          users={users}
          setUsers={setUsers}
        />
      </main>

      <footer>
        <small>JSONPlaceholder used for API (POST/PUT/DELETE are simulated and not persisted)</small>
      </footer>
    </div>
  )
}
