# Synapse Capital

L’accueil propose un prompt macroéconomique à copier dans une IA. L’IA choisie par le lecteur produit le rapport PDF.

## Site local

```sh
python3 -m http.server 3000
```

Vercel sert les pages statiques et la route facultative `/api/chat`. Les rapports déjà publiés dans `reports/` sont archivés. Pour modifier le prompt macroéconomique, éditer le champ de copie dans `index.html`.
