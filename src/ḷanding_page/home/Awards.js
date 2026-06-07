import React from 'react'

export default function Awards() {
  return (
    <div className='container-fluid mt-5 mb-5'> 
        <div className='row  '>
            <div className='col-6 p-5'>
              <img src='media/largestBroker.svg' alt='Large Broker' className='img-fluid mb-3 mt-3'/>
            </div>
            <div className='col-6 p-5'>
               <h1>Largest stock broker in India</h1>
               <p className='mb-5'>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
               <div className='row'>
                <div className='col-6 '>
                    <ul>  
                       <li>Futures and Options</li>
                       <li> Commodity derivatives</li>
                       <li>Currency derivatives</li>
                 
                </ul>
                  </div>
                  <div className='col-6 '>
                    <ul>
                      <li>Stocks & IPOs</li>
                      <li>Direct mutual funds</li>
                      <li>Bonds and Govt. securities</li>
                    </ul>
                  </div>
                </div>
               <img  className='p-4' src='media\pressLogos.png' style={{width:"80%"}}/>
              
            </div>
        </div>
    </div>
  )
}
