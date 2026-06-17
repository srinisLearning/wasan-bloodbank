import React from 'react'

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
    <div className='flex flex-col h-screen'>
    <div>
        {children}
    </div>
    <div className='p-6 bg-primary'></div>
    </div>
    </>
  )
}

export default PublicLayout