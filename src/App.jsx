import { Route, Routes } from 'react-router-dom';
import { lazy } from 'react';

const HomePage = lazy(() => import('./pages/HomePage/HomePage.jsx'))
const Catalog = lazy(()=> import('./pages/Catalog/Catalog.jsx'))
const Camper = lazy(()=> import('./pages/CamperPage/CamperPage.jsx'))

function App() {

  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/catalog' element={<Catalog/>}></Route>
        <Route path='/catalog/:id' element={<Camper/>}></Route>
      </Routes>
    </div>
  )
}

export default App
