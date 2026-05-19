import React from 'react'
import Header from '../components/Header'
import Section10 from '../components/Section10'
import FormationFooter from '../components/FormationFooter'
import Certificate from '../components/Certificate'
import What from '../components/What'
import Footer from '../components/Footer'
import Blog from './Blog'

const Main = () => {
  return (
    <>
        
        <Section10/>
        <FormationFooter/>
        <div className='pr-[60px] pl-[200px]'>
            <Certificate/>
        </div>
        <What/>
        <Blog/>
        <Footer/>
    </>
  )
}

export default Main