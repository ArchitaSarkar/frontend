import React from 'react'

export default function Team() {
  return (
    <div className='container'>
        <div className='row text-center'> 
            <h2>People</h2>
        </div>
        <div className='row'>
            <div className='col-md-6 text-center my-5'>
                <img src='media\nithinKamath.jpg' className='img-fluid' alt='nithinKamath' style={{borderRadius:"100%", width:"60%"}}/>
                </div>
            <div className='col-md-6  my-5 pt-5'>
                <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry. </p>
                <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                <p>Playing basketball is his zen.</p>
                </div>    

        </div>
    </div>
  )
}
