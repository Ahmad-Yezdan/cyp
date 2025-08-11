import React from 'react'

export default function Footer() {

    const year= new Date().getFullYear()
    return (
        <footer className='bg-primary py-2'>

            <div className='container'>
                <div className='row'>
                    <div className='col'>
                       <p className='mb-2 text-center text-white'>&copy; {year}. All Rights Reserved</p>
                    </div>
                </div>
                <div className='row'>
                    <div className='col'>
                       <p className='mb-0 text-center text-white'><b>Computer Science Department at <a href="https://gcuf.edu.pk/" target='_blank' className='footer-anchor'>GCUF</a></b></p>
                    </div>
                </div>
            </div>

        </footer>
    )
}
