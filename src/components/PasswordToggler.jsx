import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react'

const PasswordToggler = () => {

  const [passwordShown, setPasswordShown] = useState(false);

  return (
    <div className='flex flex-col items-center justify-center p-4'>
      <input
        type={passwordShown ? "text" : "password"}
        placeholder="Enter your password"
        className="mb-4 p-2 border border-gray-300 rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={() => setPasswordShown(!passwordShown)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
          {passwordShown ? <EyeOff size={20} />: <Eye size={20} />}
        </button>
    </div>
  )
}

export default PasswordToggler
