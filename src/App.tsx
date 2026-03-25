/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Record } from "./pages/Record";
import { History } from "./pages/History";
import { Leaderboard } from "./pages/Leaderboard";
import { Social } from "./pages/Social";
import { Profile } from "./pages/Profile";
import { Login } from "./pages/Login";
import { Settings } from "./pages/Settings";
import { RecordDetail } from "./pages/RecordDetail";
import { Notifications } from "./pages/Notifications";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/record" element={<Record />} />
          <Route path="/record/:id" element={<RecordDetail />} />
          <Route path="/history" element={<History />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/social" element={<Social />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </Layout>
    </Router>
  );
}


