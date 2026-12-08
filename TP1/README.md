[README.md](https://github.com/user-attachments/files/36065676/README.md)
# TP1 — Développement Web (HTML · CSS · JavaScript)

TP1 contient 4 exercices. Chacun se trouve dans son propre dossier et a ses fichiers `index.html`, `style.css` et `script.js`.

| Exercice | Dossier | Sujet |
|---|---|---|
| Exercice 1 | [`EXE1`](./EXE1) | QCM avec correction et résultat |
| Exercice 2 | [`EXE2`](./EXE2) | Vérification d'une adresse email |
| Exercice 3 | [`EXE3`](./EXE3) | Tri d'un tableau de nombres |
| Exercice 4 | [`EXE4`](./EXE4) | Somme de trois durées (h/min/s) |

> ▶️ **Lancement :** les fichiers CSS/JS sont liés avec des chemins absolus (`/EXE1/style.css`…). Il faut donc ouvrir le dossier `TP1` comme racine d'un serveur local, par exemple **Live Server** dans VS Code, ou `python -m http.server` lancé depuis `TP1`, puis aller sur `http://localhost:8000/EXE1/index.html`.

---

## Exercice 1 — QCM

Ce QCM contient 5 questions : 3 à choix multiples (cases à cocher) et 2 à choix unique (boutons radio). Trois boutons permettent de l'utiliser :

- **INITIALISER** : vide le formulaire (`form.reset()`).
- **AFFICHER** : ouvre une nouvelle fenêtre avec le corrigé. Les bonnes réponses sont en vert et les mauvaises en rouge.
- **RESULTAT** : ouvre une fenêtre qui indique, pour chaque question, si la réponse est correcte ou incorrecte.

**Formulaire rempli :**

<img width="900" height="984" alt="exe1-reponses" src="https://github.com/user-attachments/assets/f3214129-5802-4030-9828-e8d5be57efea" />


**Bouton AFFICHER (corrigé) :**

<img width="650" height="900" alt="exe1-corrige" src="https://github.com/user-attachments/assets/27a2f456-da37-49e1-9e6c-b30f8b2a7e73" />


**Bouton RESULTAT :**

<img width="450" height="300" alt="exe1-resultat" src="https://github.com/user-attachments/assets/b0b98d1b-d67c-4a0d-843d-2be16cbec81f" />


---

## Exercice 2 — Vérification email

Ce formulaire contient un seul champ email. Au clic sur **submit**, la fonction `valideEmail()` teste la saisie avec l'expression régulière `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. Si l'adresse n'est pas valide, une alerte *« Please enter a valid email address. »* s'affiche.

<img width="900" height="800" alt="exe2-email" src="https://github.com/user-attachments/assets/baee24d9-610a-4652-b396-b8d5adf22080" />


---

## Exercice 3 — Trier un tableau

Le tableau de départ est `[8, 3, 12, 1]`. Le bouton **Trier** appelle `sort((a, b) => a - b)`, qui fait un tri numérique croissant, puis affiche le résultat.

**Avant le tri :**

<img width="900" height="800" alt="exe3-avant" src="https://github.com/user-attachments/assets/0cf3fda1-7bde-457d-892e-c34f51f5a030" />


**Après le clic sur Trier :**

<img width="900" height="800" alt="exe3-trie" src="https://github.com/user-attachments/assets/08fd23fe-0ec6-4ac1-812f-2ed66a4e290c" />


---

## Exercice 4 — Somme de trois temps

L'utilisateur saisit trois durées en heures, minutes et secondes. Le bouton **Somme** convertit tout en secondes, fait le total, puis l'exprime en **jours / heures / minutes / secondes** :

```js
const total   = (h1 + h2 + h3) * 3600 + (m1 + m2 + m3) * 60 + s1 + s2 + s3;
const jours   = Math.floor(total / 86400);
const heures  = Math.floor((total % 86400) / 3600);
const minutes = Math.floor((total % 3600) / 60);
const secondes = total % 60;
```

Exemple : 10:45:30 + 8:30:50 + 7:50:40 = **1 jour 3 h 7 min 0 s**

**Avant le clic sur Somme** (les trois temps sont saisis, le total est encore vide) :

<img width="900" height="800" alt="exe4-somme" src="https://github.com/user-attachments/assets/33233297-890a-45a0-81fa-17d3045d4562" />

