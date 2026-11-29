import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loadLeagues } from "./redux/actions";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import LeagueList from "./pages/Leagues/LeagueList";
import LeagueDetail from "./pages/Leagues/LeagueDetail";
import LeagueForm from "./pages/Leagues/LeagueForm";
import ClubList from "./pages/Clubs/ClubList";
import ClubDetail from "./pages/Clubs/ClubDetail";
import ClubForm from "./pages/Clubs/ClubForm";
import PlayerList from "./pages/Players/PlayerList";
import PlayerDetail from "./pages/Players/PlayerDetail";
import PlayerForm from "./pages/Players/PlayerForm";
import MatchList from "./pages/Matchs/MatchList";
import MatchDetail from "./pages/Matchs/MatchDetail";
import MatchForm from "./pages/Matchs/MatchForm";
import "./App.css";

export default function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    dispatch(loadLeagues());
  }, [dispatch]);

  if (
    !isAuthenticated &&
    !["/login", "/register"].includes(location.pathname)
  ) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      {isAuthenticated && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/leagues" element={<LeagueList />} />
        <Route path="/leagues/:id" element={<LeagueDetail />} />
        <Route path="/addLeague" element={<LeagueForm />} />
        <Route path="/leagues/:id/edit" element={<LeagueForm />} />

        <Route path="/clubs" element={<ClubList />} />
        <Route path="/clubs/:id" element={<ClubDetail />} />
        <Route path="/addclub" element={<ClubForm />} />
        <Route path="/clubs/:id/edit" element={<ClubForm />} />

        <Route path="/players" element={<PlayerList />} />
        <Route path="/players/:id" element={<PlayerDetail />} />
        <Route path="/addplayer" element={<PlayerForm />} />
        <Route path="/players/:id/edit" element={<PlayerForm />} />

        <Route path="/matchs" element={<MatchList />} />
        <Route path="/matchs/:id" element={<MatchDetail />} />
        <Route path="/addMatch" element={<MatchForm />} />
        <Route path="/matchs/:id/edit" element={<MatchForm />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
