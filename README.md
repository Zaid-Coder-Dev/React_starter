# FIFA Manager

A small football management app built with **React**. It lets an administrator manage leagues, clubs, players and matches for a season, after logging in.

This project is the graded TP9 (module M204 – Frontend development).

## Technologies

- React 18
- Redux (classic `combineReducers`, no Redux Toolkit) with `redux-thunk`
- React Router
- Plain CSS (one CSS file per component or page)

## Features

- **Authentication**: login and registration. Both redirect to the dashboard (home page). All other pages are protected.
- **Dashboard**: counters for leagues, clubs, players and upcoming matches, plus the next 5 matches.
- **Leagues**: list, details, add, edit, delete. Filter by status and sort by name. Leagues are also loaded from an API with a thunk.
- **Clubs**: list, details, add, edit, delete. Filter by league and by number of players, sort by name.
- **Players**: list, details, add, edit, delete. Filter by club, sort by name.
- **Matches**: list, details, add, edit, delete. Filter by status, sort by date. Scorers can be chosen for each team.
- **Linked data**: deleting a league deletes its clubs, and deleting a club deletes its players and matches.
- **About** page.

## Test accounts

| Username | Password |
| --- | --- |
| `admin` | `admin1234` |
| `sara` | `sara12345` |
| `youssef` | `youssef123` |
| `amina` | `amina12345` |
| `johndoe` | `securepassword123` |

You can also create your own account on the registration page.

## Run the project

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Project structure

```
public/
  images/
    clubs/         club logos
    players/       player photos
    screenshots/   screenshots used in this README
src/
  components/      Navbar, ClubCard, PlayerCard, MatchCard, LeagueCard, ClubLogo, PlayerPhoto
  pages/           Home, About, Auth, Leagues, Clubs, Players, Matchs
  redux/           actions.js, one reducer per entity, store.js, data.js (seed data)
  App.jsx          routes
  index.js
```

## Screenshots

### Login and registration

![Login](public/images/screenshots/login.png)
![Register](public/images/screenshots/register.png)

### Home

![Home](public/images/screenshots/accueil.png)

### About

![About](public/images/screenshots/about.png)

### Leagues

![Leagues](public/images/screenshots/championnats.png)
![League details](public/images/screenshots/league-detail.png)
![League form](public/images/screenshots/league-form.png)

### Clubs

![Clubs](public/images/screenshots/clubs.png)
![Club details](public/images/screenshots/club-detail.png)
![Club form](public/images/screenshots/club-form.png)

### Players

![Players](public/images/screenshots/joueurs.png)
![Player details](public/images/screenshots/player-detail.png)
![Player form](public/images/screenshots/player-form.png)

### Matches

![Matches](public/images/screenshots/matchs.png)
![Match details](public/images/screenshots/match-detail.png)
![Match form](public/images/screenshots/match-form.png)

## Author

Zaid El Khamlichi – ISMO, Digital Development
