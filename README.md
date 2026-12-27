# Synapse Capital

L’accueil présente les actifs du portefeuille en cartes, avec des arguments sourcés, des votes signés par initiales et des commentaires partagés.

## Avis sur les actifs

- `positions.js` détermine les cartes affichées et leur ordre, de la plus grosse position à la plus petite (tri automatique) ; `data/avis.json` contient noms, descriptions et arguments.
- Pour ajouter des arguments à un actif, lui donner un `id` et autant de points `pour` que `contre`. Ne pas réutiliser l’`id` d’un point pour un autre argument : les votes y sont rattachés.
- Les membres ajoutent leurs propres arguments depuis les cartes (encadré violet « Ajouté par … ») ; seul le navigateur de l’auteur peut les supprimer.
- `/api/avis` enregistre votes, commentaires et arguments des membres dans Redis. Dans Vercel : Storage → Upstash for Redis → connecter au projet, puis redéployer. Les variables `KV_REST_API_URL` et `KV_REST_API_TOKEN` sont alors créées automatiquement.
- Les initiales sont déclaratives : il n’y a pas de compte ni de mot de passe.

## Site local

```sh
python3 -m http.server 3000
```

Vercel sert les pages statiques et la route facultative `/api/chat`. Les rapports déjà publiés dans `reports/` sont archivés.
