import { useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7166'

export default function LegoList({ token }) {
  const [legoSets, setLegoSets] = useState([])
  const [newName, setNewName] = useState('')
  const [newPrice, setNewPrice] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const loadSets = async () => {
      setError('')
      try {
        const response = await fetch(`${API_BASE_URL}/api/lego`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        if (!response.ok) {
          setError('Failed to load Lego sets.')
          return
        }

        const data = await response.json()
        setLegoSets(data)
      } catch (err) {
        setError('Failed to load Lego sets.')
      }
    }

    loadSets()
  }, [token])

  const handleAdd = async () => {
    setError('')

    const trimmedName = newName.trim()
    const priceValue = Number(newPrice)

    if (!trimmedName || Number.isNaN(priceValue)) {
      setError('Enter a name and a valid price.')
      return
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/lego`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: trimmedName,
          price: priceValue
        })
      })

      if (!response.ok) {
        setError('Failed to add Lego set.')
        return
      }

      const added = await response.json()
      setLegoSets((prev) => [...prev, added])
      setNewName('')
      setNewPrice('')
    } catch (err) {
      setError('Failed to add Lego set.')
    }
  }

  const handleDelete = async (id) => {
    setError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/lego/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (!response.ok && response.status !== 204) {
        setError('Failed to delete Lego set.')
        return
      }

      setLegoSets((prev) => prev.filter((set) => set.id !== id))
    } catch (err) {
      setError('Failed to delete Lego set.')
    }
  }

  return (
    <div className="card">
      <h3>My Collection</h3>
      <div className="row">
        <input
          placeholder="Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          placeholder="Price"
          type="number"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
        <button onClick={handleAdd}>Add Set</button>
      </div>
      {error && <p className="error">{error}</p>}
      <ul className="list">
        {legoSets.map((set) => (
          <li key={set.id} className="list-item">
            <span>
              {set.name} - ${set.price}
            </span>
            <button className="danger" onClick={() => handleDelete(set.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
