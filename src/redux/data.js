export const initialUsers = [
  { nom: "Admin", prenom: "Super", username: "admin", email: "admin@fifa.ma", password: "admin1234" },
  { nom: "Doe", prenom: "John", username: "johndoe", email: "john.doe@example.com", password: "securepassword123" },
  { nom: "Benali", prenom: "Sara", username: "sara", email: "sara.benali@fifa.ma", password: "sara12345" },
  { nom: "Alaoui", prenom: "Youssef", username: "youssef", email: "youssef.alaoui@fifa.ma", password: "youssef123" },
  { nom: "Idrissi", prenom: "Amina", username: "amina", email: "amina.idrissi@fifa.ma", password: "amina12345" },
];

export const initialLeagues = [
  { id: 1, name: "Premier League", country: "Angleterre", season: "2026-27 English Premier League", year: 2026, status: "active" },
  { id: 2, name: "La Liga", country: "Espagne", season: "2026-27 Spanish LALIGA", year: 2026, status: "active" },
  { id: 3, name: "Botola Pro", country: "Maroc", season: "2026-27 Botola", year: 2026, status: "active" },
  { id: 4, name: "Serie A", country: "Italie", season: "2026-27 Italian Serie a", year: 2026, status: "suspendu" },
];

export const initialClubs = [
  { id: 1, name: "Manchester City", country: "Angleterre", city: "Manchester", abbreviation: "MCI", logo: "/images/clubs/city.svg", leagueId: 1 },
  { id: 2, name: "Arsenal", country: "Angleterre", city: "Londres", abbreviation: "ARS", logo: "/images/clubs/arsenal.png", leagueId: 1 },
  { id: 3, name: "Real Madrid", country: "Espagne", city: "Madrid", abbreviation: "RMA", logo: "/images/clubs/real.png", leagueId: 2 },
  { id: 4, name: "FC Barcelona", country: "Espagne", city: "Barcelone", abbreviation: "FCB", logo: "/images/clubs/fcb.png", leagueId: 2 },
  { id: 5, name: "Wydad AC", country: "Maroc", city: "Casablanca", abbreviation: "WAC", logo: "/images/clubs/wydad.png", leagueId: 3 },
  { id: 6, name: "Raja CA", country: "Maroc", city: "Casablanca", abbreviation: "RCA", logo: "/images/clubs/raja.jpeg", leagueId: 3 },
  { id: 7, name: "AC Milan", country: "Italie", city: "Milan", abbreviation: "ACM", logo: "/images/clubs/milan.png", leagueId: 4 },
];

export const initialPlayers = [
  { id: 1, name: "Erling Haaland", position: "Attaquant", clubId: 1, age: 25, number: 9, country: "Norvège", photo: "/images/players/haaland.jpeg" },
  { id: 2, name: "Phil Foden", position: "Milieu", clubId: 1, age: 25, number: 47, country: "Angleterre", photo: "/images/players/foden.webp" },
  { id: 3, name: "Bukayo Saka", position: "Attaquant", clubId: 2, age: 24, number: 7, country: "Angleterre", photo: "/images/players/saka.jpg" },
  { id: 4, name: "Jude Bellingham", position: "Milieu", clubId: 3, age: 22, number: 5, country: "Angleterre", photo: "/images/players/bellingham.jpg" },
  { id: 5, name: "Lamine Yamal", position: "Attaquant", clubId: 4, age: 18, number: 19, country: "Espagne", photo: "/images/players/yamal.jpg" },
  { id: 6, name: "Yahia Attiyat Allah", position: "Défenseur", clubId: 5, age: 31, number: 3, country: "Maroc", photo: "/images/players/attiyat.webp" },
  { id: 7, name: "Rafael Leão", position: "Attaquant", clubId: 7, age: 26, number: 10, country: "Portugal", photo: "/images/players/leao.png" },
];

export const initialMatchs = [
  { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: "2026-01-10", time: "20:45", status: "Terminé", homeScore: 2, awayScore: 1, duration: 90, homeScorers: [1, 2], awayScorers: [3] },
  { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: "2026-01-15", time: "21:00", status: "Terminé", homeScore: 1, awayScore: 1, duration: 90, homeScorers: [4], awayScorers: [5] },
  { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: "2026-02-20", time: "17:00", status: "Terminé", homeScore: 1, awayScore: 0, duration: 90, homeScorers: [6], awayScorers: [] },
  { id: 4, leagueId: 1, homeClubId: 2, awayClubId: 1, date: "2026-03-15", time: "16:30", status: "Terminé", homeScore: 0, awayScore: 2, duration: 90, homeScorers: [], awayScorers: [1, 2] },
  { id: 5, leagueId: 2, homeClubId: 4, awayClubId: 3, date: "2026-03-22", time: "21:00", status: "Terminé", homeScore: 1, awayScore: 0, duration: 90, homeScorers: [5], awayScorers: [] },
  { id: 6, leagueId: 3, homeClubId: 6, awayClubId: 5, date: "2026-04-05", time: "19:00", status: "Terminé", homeScore: 0, awayScore: 0, duration: 90, homeScorers: [], awayScorers: [] },
  { id: 7, leagueId: 2, homeClubId: 4, awayClubId: 3, date: "2026-11-29", time: "21:00", status: "En cours", homeScore: 1, awayScore: 0, duration: 35, homeScorers: [5], awayScorers: [] },
  { id: 8, leagueId: 1, homeClubId: 2, awayClubId: 1, date: "2026-12-05", time: "17:30", status: "À venir", homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 9, leagueId: 3, homeClubId: 6, awayClubId: 5, date: "2026-12-10", time: "18:00", status: "À venir", homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 10, leagueId: 1, homeClubId: 1, awayClubId: 2, date: "2026-12-20", time: "16:00", status: "À venir", homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 11, leagueId: 2, homeClubId: 3, awayClubId: 4, date: "2026-12-22", time: "21:00", status: "À venir", homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 12, leagueId: 3, homeClubId: 5, awayClubId: 6, date: "2026-12-28", time: "18:00", status: "À venir", homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
];
