Apprendre le js et les frameworks
Implementer


## Base de donée a continuer
model Friend {
  id        Int      @id @default(autoincrement())
  status    String
}

model Message {
  id        Int      @id @default(autoincrement())
  content   String
}

model Auth {
  id        Int      @id @default(autoincrement())
}

model Game {
  id        Int      @id @default(autoincrement())
  in_game   Boolean  @default(false)
}



## Routes
🔐 Authentification (obligatoire) 🚧
    POST	/api/auth/register	Créer un compte (email + password) ✅
    POST	/api/auth/login	    Se connecter, renvoie un token/session ✅
    POST	/api/auth/logout	Se déconnecter 🚧
    POST	/api/auth/refresh	Renouveler un token expiré
    GET     /api/auth/me	    Récupérer les infos de l'utilisateur connecté ✅


👤 Utilisateurs & Profil (obligatoire) 🚧
    Méthode	Route	                Description ✅
    GET	    /api/users	            Liste des utilisateurs ✅
    GET	    /api/users/:id	        Profil d'un utilisateur précis ✅
    PUT	    /api/users/:id	        Modifier son profil ✅
    DELETE	/api/users/:id	        Supprimer son compte ✅
    POST	/api/users/:id/avatar	Uploader un avatar ❌
    GET	    /api/users/:id/status	Statut en ligne/hors ligne ✅


🤝 Amis (obligatoire — "User interaction" module)
    GET	    /api/friends	        Liste de mes amis
    POST	/api/friends/:id	    Ajouter un ami
    DELETE	/api/friends/:id	    Retirer un ami
    GET	    /api/friends/requests	Demandes d'amis en attente
    POST	/api/friends/:id/accept	Accepter une demande


💬 Chat (si module "User interaction / Chat")
    GET	    /api/messages/:userId	Historique des messages avec un user
    POST	/api/messages	        Envoyer un message
    DELETE	/api/messages/:id	    Supprimer un message
    POST	/api/users/:id/block	Bloquer un utilisateur (chat avancé)
    WS	    /ws/chat	            Connexion WebSocket pour le chat en temps réel


🎮 Jeu / Game (si module Gaming)
    POST	/api/games	Créer/démarrer une partie
    GET	    /api/games/:id	État d'une partie en cours
    POST	/api/games/:id/move	Envoyer une action de jeu
    GET	    /api/games/history	Historique des parties d'un user
    WS	    /ws/game/:id	Connexion WebSocket pour jouer en temps réel


🏆 Tournois (si module Tournament)
    POST	/api/tournaments	            Créer un tournoi
    GET	    /api/tournaments	            Liste des tournois
    GET	    /api/tournaments/:id	        Détails + bracket d'un tournoi
    POST	/api/tournaments/:id/join	    S'inscrire à un tournoi
    GET	    /api/tournaments/:id/matches	Liste des matchs du tournoi


📊 Stats & Notifications (si modules concernés)
    GET	/api/users/:id/stats	    Stats de jeu (victoires, défaites, ranking)
    GET	/api/leaderboard	        Classement général
    GET	/api/notifications	        Notifications de l'utilisateur
    PUT	/api/notifications/:id/read	Marquer comme lue


🔑 OAuth / 2FA (si modules concernés)
    GET	    /api/auth/google	        Redirection vers OAuth Google
    GET	    /api/auth/google/callback	Retour d'OAuth Google
    POST	/api/auth/2fa/enable	    Activer le 2FA
    POST	/api/auth/2fa/verify	    Vérifier le code 2FA