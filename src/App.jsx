import Accordian from "./components/Accordian"
import DarkModeToggler from "./components/DarkModeToggler"
import PasswordToggler from "./components/PasswordToggler"
import ProgressBar from "./components/ProgressBar"



function App() {


  return (
    <div>
      <div className="p-6 min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">🌗 Dark Mode Toggle</h1>
          <DarkModeToggler />
        </div>
        <p>
          This text will switch colors depending on light or dark mode.
        </p>
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-4">📂 React Accordion</h1>
          <Accordian />
        </div>
        <h1 className="text-2xl font-bold">ProgressBar</h1>
        <ProgressBar />
        <PasswordToggler/>
      </div>    
    </div>
  )
}

export default App
