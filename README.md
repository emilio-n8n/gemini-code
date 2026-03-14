# Ultimate Display Concept (Project O-9)

Ce projet est conçu pour présenter un écran conceptuel ultra-wide de type "Odyssey G9".
Il a été développé avec :
- **Next.js (App Router)**
- **React 18**
- **React Three Fiber (R3F) & Drei**
- **GSAP (ScrollTrigger)**
- **Tailwind CSS**
- **Framer Motion**

L'architecture est totalement pilotée par le scroll (Scrollytelling).
La synchronisation est gérée via un `animProxy` dans `components/Store.ts`.
Au lieu de forcer de multiples `setState` coûteux, le thread UI (GSAP) écrit directement dans ce proxy, et le thread WebGL (R3F `useFrame`) vient lire et interpoler `(lerp)` ces valeurs à 60/120fps.

## Architecture

1. `app/page.tsx` : La timeline 2D HTML est affichée en premier plan avec un `pointer-events-none` (sauf sur les boutons) par-dessus le Canvas 3D fixé en background.
2. `config/chapters.ts` : La configuration texte de chaque chapitre. Modifier ce fichier met à jour le contenu de l'overlay UI.
3. `components/Timeline.tsx` : Exécute SCROLLTRIGGER (GSAP) et mappe le scroll pour manipuler l'objet partagé `animProxy`.
4. `components/Monitor.tsx` : Crée de façon procédurale l'écran en 3D (`CylinderGeometry`), lui applique un `RenderTexture` avec une sous-scène animée, et relève des variables proxies (comme `rgbRingIntensity` ou `hdrMode`).
5. `components/Scene.tsx` : Met en place la `CameraRig` qui interpole doucement la caméra à partir du `animProxy`.

## Lancement Local

Ce dossier contient un projet complet. Tu peux l'initier de cette façon :
1. Ouvre ton terminal
2. Rends-toi dans le dossier du projet (`cd /Users/emiliomoreau/my-projects/powerfull-website/gemini`)
3. Vérifie tes dépendances, et utilise la commande classique sans que je l'écrive : run install command and dev command.

## Comment modifier

- **Nouvelle étape** : Ajouter un pas sur la Timeline `components/Timeline.tsx`, modifier `chapters.ts`, et rajouter une transition `.to(animProxy, {...})`.
- **Nouveau modèle 3D** : Dans `Monitor.tsx`, remplace la géométrie générée procéduralement par une node GLTF de `@react-three/drei` (`useGLTF`). Branche ton `.glb` et ça s'ancrera dans la logique !
