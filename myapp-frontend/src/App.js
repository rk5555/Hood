import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import CreatePost from './components/CreatePost';
import Feed from './components/Feed';
import Home from './components/home';


function App() {
  return (
    <Router>
      <nav style={{ padding: 10 }}>
        <Link to="/register" style={{ margin: '0 10px' }}>Register</Link>
        <Link to="/login" style={{ margin: '0 10px' }}>Login</Link>
        <Link to="/create" style={{ margin: '0 10px' }}>Create Post</Link>
        <Link to="/feed" style={{ margin: '0 10px' }}>Feed</Link>
      </nav>

      <Routes>
      
        <Route path="/" element={<h2 style={{ padding: 20 }}>Welcome to MyApp!</h2>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/" element={<Home />} />
        

      </Routes>
    </Router>
  );
}

export default App;
