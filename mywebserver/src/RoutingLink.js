import React from "react";
import { BrowserRouter, Routes, Route ,Link} from 'react-router-dom';
import Home from './style/Home';
import About from './style/About';
import Contact from './style/Contact';

function App() {
    return (
        <div className="App">
            <BrowserRouter>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/Contact">Contact</Link></li>
            </ul>
<Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/Contact" element={<Contact />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}                                     

export default App;

                
 