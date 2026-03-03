
import './App.css';
import {Route, BrowserRouter, Routes} from "react-router-dom";
import EmailPage from './Components/EmailPage';
import NamePage from './Components/NamePage';


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<NamePage/>}/>
          <Route path='/email' element={<EmailPage/>} />
        </Routes>
      </BrowserRouter>

  
    </div>
  );
}

export default App;
