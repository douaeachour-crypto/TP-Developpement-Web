import { useState } from 'react'

function ProfileCard({ user }) {
  // Chaque carte a SES PROPRES compteurs (state local)
  const [likes, setLikes] = useState(0)
  const [dislikes, setDislikes] = useState(0)

  const score = likes - dislikes

  return (
    <div className="card">
      <img src={user.imageUrl} alt={'Photo de ' + user.name} />
      <h2>{user.name}</h2>
      <p className="age">{user.age} ans</p>
      <p className="info">📍 {user.city}, {user.country}</p>
      <p className="info">✉️ {user.email}</p>

      <div className="buttons">
        <button className="like" onClick={() => setLikes(likes + 1)}>
          👍 <span>{likes}</span>
        </button>
        <button className="dislike" onClick={() => setDislikes(dislikes + 1)}>
          👎 <span>{dislikes}</span>
        </button>
      </div>

      <p className={`score ${score > 0 ? 'positive' : score < 0 ? 'negative' : ''}`}>
        Score : {score > 0 ? '+' : ''}{score}
      </p>

      {(likes > 0 || dislikes > 0) && (
        <button
          className="reset"
          onClick={() => {
            setLikes(0)
            setDislikes(0)
          }}
        >
          Réinitialiser
        </button>
      )}
    </div>
  )
}

export default ProfileCard
