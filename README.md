# Synapse Capital

L’accueil propose un prompt à copier dans une IA. La page publique `prompt.html` contient les consignes, le contexte macroéconomique agrégé et les ressources associées. L’IA choisie par le lecteur produit le rapport PDF.

## Site local

```sh
python3 -m http.server 3000
```

Vercel sert les pages statiques et la route facultative `/api/chat`. Les rapports déjà publiés dans `reports/` sont archivés. Pour actualiser les ressources du prompt, modifier `prompt.html`.
