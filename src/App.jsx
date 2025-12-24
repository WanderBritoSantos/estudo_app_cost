//importar arquivos 
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
//importa as pages
import Home from './components/pages/Home'
import Company from './components/pages/Company'
import Contact from './components/pages/Contact'
import NewProject from './components/pages/NewProject'
import Projects from './components/pages/Projects'
import Project from './components/pages/Project'
import Footer from './components/layout/Footer'

import Container from './components/layout/Container'
import NavBar from './components/layout/NavBar'

function App() {


  return (
    <>
         <Router>
      
          <NavBar/>
        
              <Routes>
                {/* rotas  */}
                    <Route exact path="/home" element={<Container customClass='min-height'><Home/></Container>}></Route>   
                    <Route path="projects" element={<Container customClass='min-height'><Projects/></Container>}></Route>
                    <Route path="contact" element={<Container customClass='min-height'><Contact/></Container>}></Route>
                    <Route path="company" element={<Container customClass='min-height'><Company/></Container>}></Route>
                    <Route path="newproject" element={<Container customClass='min-height'><NewProject/></Container>}></Route>
                    <Route path="Project/:id" element={<Container customClass='min-height'><Project/></Container>}></Route>

              </Routes>
       

         <Footer></Footer>
         </Router>
    </>
  )
}

export default App