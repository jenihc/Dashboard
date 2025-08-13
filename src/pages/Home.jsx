
import React from 'react'

import '../App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">

        <main className='main'>
          <nav className='nav'>
            <p className='flex'>

              <i class="bi bi-house-door-fill h1"></i>
              <p>Home <br /> Automation</p>
            </p>

            <ul className='lista'>
              <li>Dashboard</li>
              <li><i class="bi bi-motherboard-fill"></i>  Devices</li>
              <li><i class="bi bi-bar-chart-fill"></i>  Statics</li>
              <li><i class="bi bi-gear-fill"></i>  Settings</li>
            </ul>
          </nav>
          <div className='container'>
            <div className="section">
              <div className="sec1">
                <div className="art1">
                  <p>Living Room</p>
                  <p>Temperaturo</p>
                  <div className="graf">
                    25.2°c
                  </div>
                </div>
                <div className="art2">
                  <div className="artigo1">
                    <div>Light</div>
                    <div><i class="bi bi-lightbulb-fill"></i></div>
                  </div>
                  <div className="artigo2">
                    <div>
                      <h1>Humidity</h1>
                      <p>Bedroom</p>
                      <h2>48%</h2>
                    </div>
                    <i class="bi bi-droplet-fill"></i>
                  </div>
                </div>
              </div>
              <div className="sec2">
                <div className="white">
                  <div>Security <br /> ARMED</div>
                  <div><i class="bi bi-lock-fill"></i></div>
                </div>
                <div className="black">
                  <i class="bi bi-camera-fill"></i>
                  <h1>Camera</h1>
                  <p>3 Devices</p>
                </div>
                <div className="black">
                  <i class="bi bi-bar-chart-line-fill"></i>
                  <h1>Energy Usage</h1>
                  <p>3560 Kwh</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </header>
    </div>
  );
}

export default App;
