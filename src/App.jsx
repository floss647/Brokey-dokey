import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import YourData from './pages/YourData.jsx'
import Draw from './pages/Draw.jsx'
import Scan from './pages/Scan.jsx'
import GetBag from './pages/GetBag.jsx'
import FreeEntry from './pages/FreeEntry.jsx'
import Rules from './pages/Rules.jsx'
import Account from './pages/Account.jsx'
import Partners from './pages/Partners.jsx'
import Buyers from './pages/Buyers.jsx'
import Schools from './pages/Schools.jsx'
import Privacy from './pages/Privacy.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="your-data" element={<YourData />} />
        <Route path="draw" element={<Draw />} />
        <Route path="scan" element={<Scan />} />
        <Route path="get-a-bag" element={<GetBag />} />
        <Route path="free-entry" element={<FreeEntry />} />
        <Route path="rules" element={<Rules />} />
        <Route path="account" element={<Account />} />
        <Route path="partners" element={<Partners />} />
        <Route path="buyers" element={<Buyers />} />
        <Route path="schools" element={<Schools />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
