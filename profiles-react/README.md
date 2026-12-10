# Profils Random User — React

Cette application **React** (Vite) affiche des cartes de profils récupérés depuis l'API [Random User](https://randomuser.me/). Chaque carte a des boutons **👍 J'aime** et **👎 Je n'aime pas**, avec leurs **propres compteurs**.

## Fonctionnalités

| Fonctionnalité | Description |
|---|---|
| API | 12 profils chargés depuis `https://randomuser.me/api/` (photo, nom, âge, ville, pays, email) |
| Cartes | Un composant réutilisable `ProfileCard`, qui reçoit `user` en props |
| Boutons Like / Dislike avec un compteur **indépendant sur chaque carte** |
| Score | Score = likes − dislikes : vert si positif, rouge si négatif |
| Réinitialiser | Remet les compteurs de la carte à 0 |
| Charger plus | Ajoute 12 nouveaux profils à la suite |
| Erreur | Un message et un bouton « Réessayer » si l'API ne répond pas |

---

## 📸 Captures d'écran

### 1. Liste des profils
<img width="956" height="417" alt="liste" src="https://github.com/user-attachments/assets/edfa1241-4076-4dca-b27f-2d5c5369db43" />


### 2. Likes / Dislikes sur des cartes (compteurs indépendants)
<img width="959" height="416" alt="like" src="https://github.com/user-attachments/assets/6c11c8db-d72a-4c4a-8567-b38cb88492b4" />


### 3. Après « Charger plus de profils »
<img width="959" height="413" alt="charger" src="https://github.com/user-attachments/assets/322b98ee-2f94-4f27-8959-f78f62b04adc" />


---

## Structure du projet

```
profiles-react/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # Point d'entrée React
    ├── App.jsx                   # Appel API (fetch) + liste des profils
    ├── App.css                   # Styles
    └── components/
        └── ProfileCard.jsx       # Une carte : photo, infos, like/dislike
```

## ⚙️ Comment ça marche

- **`useEffect` + `fetch`** : au premier affichage, `App` appelle l'API Random User. Le JSON est transformé avec `map` pour ne garder que les champs utiles (`name`, `age`, `imageUrl`...).
- **Props** : `App` passe chaque profil à `<ProfileCard user={user} />`. La carte lit `user.name`, `user.age`, `user.imageUrl`...
- **State local par carte** : chaque `ProfileCard` a ses propres `useState` (`likes` et `dislikes`). Cliquer sur une carte ne change donc pas les compteurs des autres.
- **`key={user.id}`** : React utilise cet identifiant unique (`login.uuid` de l'API) pour savoir quelle carte est laquelle. Les compteurs restent ainsi sur la bonne carte quand on charge plus de profils.
- **Charger plus** : `setUsers(prev => [...prev, ...newUsers])` ajoute les nouveaux profils sans effacer les anciens.

## Lancer le projet

```bash
cd profiles-react
npm install
npm run dev
```

Puis ouvrir `http://localhost:5173`.

## Technologies

React 19 · Vite · JavaScript (JSX) · CSS · API Random User
