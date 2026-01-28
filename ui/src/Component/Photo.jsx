import React from 'react'
import { Images } from './assets'

function Photo() {
  return (
    <div>
      <div className='grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-4'>
        {
          Images.map((img, index) => (
            <img className='w-full' key={index} src={img} />
          ))
        }
      </div>
    </div>
  )
}

export default Photo