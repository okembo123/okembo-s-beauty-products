import React from 'react'
import ig from '../ig.jpg'
import snap from '../snap.png'
import fb from '../fb.png'
import x from '../x.png'

const Footer = () => {
  return (
    <div className='row' id='footer'>
        <div className='col-md-4'>
            <h2>About Us</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae quasi,
                voluptate a nemo quia molestias quidem tenetur officiis,
                beatae nulla minima fugiat placeat, dolorum culpa ex velit id deleniti ut!</p>
            <h2>Our vision</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus aut facere
                debitis soluta ex iste quasi quam sint in! Error optio consequatur accusamus
                ipsa saepe labore voluptates nulla illo distinctio?</p>
        </div>
        <div className='col-md-4'>
            <h2>Comments </h2>
            <textarea name="" id="" placeholder='Comment Here'></textarea>
             <input type="submit" value="Send message" class="btn btn-outline-light"></input>
        </div>
        <div className='col-md-4'> 
            <h2>Join us </h2>
            <img src={ig} alt=""width="64" height="64" />
            <img src={snap} alt=""width="64" height="64" />
            <img src={fb} alt=""width="64" height="64" />
            <img src={x} alt=""width="64" height="64" />
        </div>
        <marquee behavior="" direction="right"><h5 className='text-light bg-dark'>Developed by okembo,&copy; 2026, All rights reserved</h5></marquee>
    </div>
  )
}

export default Footer