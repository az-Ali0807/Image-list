import { Routes, Route, Navigate, Link } from "react-router-dom";
import './App.css'

import ImageList from "./components/imageList";
import AddImage from  './components/create';

const App: React.FC = () => {
  const Home = () => <div>Home</div>
  
  return (
    <div className="container-fluid">
      <nav className="navbar">
        <Link to={"/add"}>Add Image</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ImageList />} />
        <Route path="/add" element={<AddImage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
};
export default App
