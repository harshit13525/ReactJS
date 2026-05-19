import React from 'react'
// import { FaBeer } from 'react-icons/fa'; 
function About() {
  return (
    <>
    <div className='bg-nevy-all'>
      <div className='text-center '>
      <h3 className='p-4 m-0 text-white'>About Me</h3>
      </div>
      <div className='d-flex gap-4 justify-content-center align-items-center w-100% p-5 text-white'>
        <div className=' text-center w-30 rounded-3'>
          <img className='rounded-3' width={'350px'} src="hk.jpeg" alt="" />
        </div>
        <div className='w-50 p-5'>
          <h3>I'm passionate</h3>
          <h2 className='txt-nm'>MERN Stack Developer</h2>
          <p>Building responsive, user-centric web applications.Creating RESTful APIs to connect your React frontend to your Node/Express backend.Managing code deployment and optimizing the performance of web apps.</p>
          <div>
            <h5 className='p-1 m-2'> Experience : 2+ Years </h5>
            <h5 className='p-1 m-2'> Location : Rajkot , India </h5>
            <h5 className='p-1 m-2'> E-Mail : Harshit13@gmail.com </h5>
            <h5 className='p-1 m-2'> Freelincing : <span className='text-success'>Available</span> </h5>
          </div>
          <button className="m-lg-1 bg-btn bg-btn1 px-4 rounded-2 "> Let's talk</button>
        </div>
      </div>
    </div>
    </>
  )
}


export default About