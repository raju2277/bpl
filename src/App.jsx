import { Suspense, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Banner from './Components/Homepage/Banner'
import Players from './Components/Homepage/Players/Players'


const fetchPlayer=async()=>{
  const res =await fetch("/data.json");
  return res.json();
}


function App() {
  const playersPromise=fetchPlayer();
  const [coins,setCoins]=useState(5000);
  return (
    <>
      <Navbar coins={coins}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>
}>
          <Players playersPromise={playersPromise} setCoins={setCoins} coins={coins}></Players>
      </Suspense>
    </>
  )
}

export default App
