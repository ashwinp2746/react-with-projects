import { Routes, Route, Outlet } from "react-router-dom";
import CreatePost from "../components/CreatePost";
import PostList from "../components/PostList";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Layout() {
  return (
    <>
      <div className="app-container">
        <Sidebar/>
        <div className="content">
          <Header />
          <Outlet/>
          <Footer />
        </div>
      </div>
    </>
  );
}

function AppRoutes() {
  return (
    <Routes>
        <Route path="/" element={<Layout/>}>
            <Route path="/" element={<PostList/>}/>
            <Route path="/create-post" element={<CreatePost/>}/>
        </Route>
    </Routes>
  );
}

export default AppRoutes;
