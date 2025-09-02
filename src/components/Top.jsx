import React from 'react'
import dayjs from 'dayjs'

const Top = () => {
    const today = dayjs();
    const day = today.format('dddd, MMMM D')

  return (
    <div className='mt-6 text-white ml-24'>
        <h1 className='text-4xl mb-2 font-bold'>
            My Day
        </h1>
        <h1 className='text-[18px]'>
            {day}
        </h1>
    </div>
  )
}

export default Top