import { useEffect, useRef, useState } from 'react'
import ProfileCard from './components/ProfileCard.jsx'

const API_URL = 'https://randomuser.me/api/?results=12&nat=fr,es,gb,us,ca'

function App() {
  const [users, setUsers] = useState([])     // liste des profils
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Récupère des profils depuis l'API Random User
  async function fetchUsers() {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error(`Erreur ${response.status}`)
      const data = await response.json()

      // On garde seulement les infos utiles
      const newUsers = data.results.map((u) => ({
        id: u.login.uuid,
        name: `${u.name.first} ${u.name.last}`,
        age: u.dob.age,
        email: u.email,
        country: u.location.country,
        city: u.location.city,
        imageUrl: u.picture.large,
      }))
      setUsers((prev) => [...prev, ...newUsers]) // on ajoute à la suite
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Au premier affichage du composant : on charge les profils.
  // (le ref évite un double chargement : en mode dev, StrictMode lance useEffect 2 fois)
  const alreadyLoaded = useRef(false)
  useEffect(() => {
    if (alreadyLoaded.current) return
    alreadyLoaded.current = true
    fetchUsers()
  }, [])

  return (
    <div className="app">
      <header>
        <h1>👥 Profils Random User</h1>
        <p>{users.length} profils affichés</p>
      </header>

      {error && (
        <div className="error">
          ❌ Impossible de charger les profils ({error})
          <button onClick={fetchUsers}>Réessayer</button>
        </div>
      )}

      <div className="grid">
        {users.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>

      {loading ? (
        <p className="loading">Chargement...</p>
      ) : (
        <button className="more-btn" onClick={fetchUsers}>
          ➕ Charger plus de profils
        </button>
      )}
    </div>
  )
}

export default App
