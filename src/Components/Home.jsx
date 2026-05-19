import React from 'react'

function Home() {
  return (
    <>
    <div className=' vh-100 px-5 w-100 bg-nevy-all d-flex justify-content-center gap-5 align-items-center'>

      <div className='w-50 p-5 text-white '>
        <h2 className='pt-2'>Hi, i'm</h2>
        <h1 className='txt-nm pt-2 fw-bold'>Harshit Kanjariya</h1>
        <h4 className=''>Full Stack Developer </h4>
        <p className='pt-1'>Full Stack Developers are tasked with overseeing the complete software development lifecycle. Their responsibilities include creating efficient, testable code to meet specific requirements and ensure operational effectiveness.</p>

        <div>
          <button className='m-lg-1 bg-btn bg-btn1  rounded-2 '>View Projects</button>
          <button className='bg-btn rounded-2'>Download CV</button>
        </div>
      </div>

      <div className='img w-50 text-center'>
          <img  src="hk.jpeg"  alt="" />
      </div>

    </div>
    </>
  )
}   

export default Home