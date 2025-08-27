import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { useState } from 'react'

const AccordianItem = ({title, content}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className='border border-black m-2 p-2'>
      <button onClick={() => setOpen(!open)}
        className='w-full flex justify-between items-center p-4 text-left font-semibold'>
        {title}
        <span>{open? <ChevronUp /> : <ChevronDown />}</span>
      </button>
      {open && 
      <div className='p-4 border rounded-lg text-gray-700 bg-gray-50'>
        {content}
      </div>
      }
    </div>
  )
}

const Accordian = () => {

  const items = [
    {
      title: "What is React?",
      content: "React is a JavaScript library for building user interfaces."
    },
    {
      title: "What is Zustand?",
      content: "Zustand is a small, fast state-management library for React."
    },
    {
      title: "What is Redux?",
      content: "Redux is a predictable state container for JavaScript apps."
    }
  ]

  return (
    <div className='max-w-md mx-auto mt-10 border rounded-lg shadow-lg'>
      {items.map((item, i) => (
        <AccordianItem key={i} title={item.title} content={item.content} />
      ))}
    </div>
  )
}

export default Accordian
