import { IUser } from '@/interfaces';
import { getCurrentUser } from '@/server-actions/users';
import React from 'react'

const RecipientDashboard = async () => {
   const userResponse = await getCurrentUser();
     if(!userResponse.success) {
         return <div>Error: {userResponse.message}</div>
     }
     const user:IUser = userResponse.data;
   return (
     <>
     <div className='flex flex-col gap-5'>Donor Dashboard</div>
     <div className='flex flex-col gap-5'>
        <p> Name : {user.name}</p>
        <p> Email : {user.email}</p>
        <p> Role : {user.role}</p>
          
     </div>
     </>
   )
}

export default RecipientDashboard