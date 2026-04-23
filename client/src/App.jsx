  import { BrowserRouter, Route, Routes } from "react-router-dom";
  import Login from "./pages/Login";
  import Register from "./pages/Register";
  import Dashboard from "./pages/Dashboard";
  import Sidebar from "./components/Sidebar/Sidebar";
  import "./index.css";
  import Navbar from "./components/Navbar/Navbar";
  import ProjectPage from "./pages/ProjectPage";

  function App() {
    return (
      <BrowserRouter>
        <div className="flex">
          <Sidebar />

          <div className="flex-1">
            <Navbar/>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/projects" element={<ProjectPage/>} />
              <Route path="/profile" element={<h1>Profile Page</h1>} />
              <Route path="/snippets" element={<h1>Snippets Page</h1>} />
              <Route path="/direct-messages" element={<h1>Direct Messages Page</h1>} />
              <Route path="/settings" element={<h1>Settings Page</h1>} />
            </Routes>
          </div>
        </div>
      
      </BrowserRouter>
    );
  }

  export default App;