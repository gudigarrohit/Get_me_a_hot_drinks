import React from 'react'
import PaymentPage from '@/Component/PaymentPage'

const Username = ({ params }) => {
  return (
    <>
      <PaymentPage username={params.username} />
    </>
  )
}

export default Username