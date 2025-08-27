
import useDarkMode from '../hooks/useDarkMode';

const DarkModeToggler = () => {

  const [darkMode, setDarkMode ] = useDarkMode();

  return (
    <button onClick={() => setDarkMode(!darkMode)}
      className="fixed top-4 right-4 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded"
    >
      {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
    </button>
  )
}

export default DarkModeToggler
