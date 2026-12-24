import React from 'react'

const layout = ({children}) => {
  return (
    <div className='flex  flex-row-reverse justify-center align-middle items-center'>
      <div>{children}</div>
      <div className='w-[50vh] h-full'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Labore aliquid, consectetur dignissimos doloremque odit modi error nemo deleniti eius earum obcaecati nulla at cumque et quam officiis vel itaque natus dolores repudiandae sapiente suscipit distinctio officia? Tempora unde exercitationem beatae optio 
        praesentium, neque dolorum eos. Nihil vel adipisci exercitationem! Excepturi.</div>
      
    </div>
  )
}

export default layout
