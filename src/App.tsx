import { Routes, Route } from "react-router-dom";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import DynastyPage from "@/pages/DynastyPage";
import Stories from "@/pages/Stories";
import StoryDetail from "@/pages/StoryDetail";
import Battles from "@/pages/Battles";
import BattleDetail from "@/pages/BattleDetail";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/home" element={<Home />} />
      <Route path="/dynasty/:id" element={<DynastyPage />} />
      <Route path="/stories" element={<Stories />} />
      <Route path="/stories/:id" element={<StoryDetail />} />
      <Route path="/battles" element={<Battles />} />
      <Route path="/battles/:id" element={<BattleDetail />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
