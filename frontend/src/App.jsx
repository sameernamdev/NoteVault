import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Createnote from "./pages/Createnote"
import Footer from "./components/Footer"
import { Noteprovider } from "./context/NoteContext"
import "./App.css"

function App() {
  return (
    <>
      <div className="container">
        <BrowserRouter>
        <Navbar />
          <Noteprovider>
            <main className="" style={{ minHeight: "88vh" }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="create" element={<Createnote />} />
            </Routes>
            </main>
          </Noteprovider>
        <Footer />
        </BrowserRouter>
      </div>


    </>
  )
}

export default App
