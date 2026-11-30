
import { Routes,Route,NavLink} from 'react-router-dom'
import About from './pages/About'
import Company from './pages/Company'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function App() {

  return (
    <div>
      <h1>라우터 실습</h1>
      <nav className='nav'>
        <NavLink to="/">홈</NavLink>|
        <NavLink to="/about">소개</NavLink>|
        <NavLink to="/company">회사</NavLink>
      </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/company' element={<Company/>}/>
      </Routes>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/company" element={<Company />} />
        <Route path="*" element={<NotFound />} />   {/* ② 맨 아래에 추가 */}
        <Route path="/about" element={<About />} />
        <Route path="/about/:id" element={<AboutDetail />} />
      </Routes>
      
    </div>
  )
}

export default App
