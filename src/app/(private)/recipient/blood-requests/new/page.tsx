import BloodRequestForm from '@/components/functional/bloodrequestform'
import PageTitle from '@/components/ui/page-title'
import React from 'react'

const NewBloodRequest = () => {
  return (
    <>
     <PageTitle title="New Blood Request" />
    <BloodRequestForm />
    </>
  )
}

export default NewBloodRequest