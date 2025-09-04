import { Navbar, Footer, Loader, Transactions, Services, Welcome } from "./components";

function App() {
  return (
    <div className="min-h-screen">
      {/* Gradient background */}
      <div className="gradient-bg-welcome">
        <Navbar />
        <Welcome />
      </div>
      <Services />
      <Transactions />
      <Footer />
    </div>
  )
}

export default App
