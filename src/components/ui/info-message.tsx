import React from 'react'

function InfoMessage({ message}: { message: string }) {
  return (
    <div className='p-5 border border-gray-300 bg-gray-100 text-sm'>
        {message}
    </div>
  )
}

export default InfoMessage