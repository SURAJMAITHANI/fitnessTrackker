import {ThemeProvider,styled} from "styled-components";
import {lightTheme} from "./utils/Themes";
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import Authentication from "./pages/Authentication";
import Dashboard from "./pages/Dashboard"
import Workouts from "./pages/Workouts"
import Tutorials from "./pages/Tutorials";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";

import Navbar from "./components/Navbar";
import {useSelector} from "react-redux"
const Container=styled.div`
width:100%;
height:100vh;
display:flex;
flex-direction:column;
background:${({theme})=>theme.bg};
color:${({theme})=>theme.text_primary};
overflow-x:hidden;
transition:all 0.2s ease;
`;

function App() {
  const {currentUser}=useSelector((state)=>state.user);
  return (
    <ThemeProvider theme={lightTheme}>
     <BrowserRouter>
     {currentUser ?(<Container>
     <Navbar currentUser={currentUser}/>
     <Routes>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="/workouts" element={<Workouts/>}/>
      <Route path="/tutorials" element={<Tutorials/>}/>
      <Route path="/blogs" element={<Blogs/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
     </Routes>
     </Container>):(
     <Container>
      <Authentication/>
     </Container>)}
     </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
