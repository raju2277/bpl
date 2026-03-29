import React, { useState } from 'react';
import { FaFlag, FaUser } from "react-icons/fa";


const card = ({player,setCoins,coins,setSelectedPlayers,selectedPlayers}) => {

    const [isSelected,setIsSelected]=useState(false);

    const handleChoosePlayer=()=>{
    
        let newCoins=coins-player.price;

        if(newCoins>=0){
            setCoins(coins-player.price)
        }
        else{
            alert("Not Enough coins to purchase ths player");
            return
        }

        alert(`${player.playerName} is Selected`);
        setIsSelected(true);
        setSelectedPlayers([...selectedPlayers, player]);
        console.log(selectedPlayers)
        
    }

    
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={player.playerImg}      alt="" />
  </figure>
  <div className="card-body">
    <h2 className="card-title"><FaUser /> {player.playerName}</h2>
    <div className='flex justify-between gap-2 items-center'>
        <div className='flex gap-2 items-center'>
            <FaFlag></FaFlag>
            <p>{player.playerCountry}</p>
        </div>

        <button className='btn btn-ghost'>Rounder</button>
    </div>
    <div className='divider'></div>
    <h2 className='font-bold'>Rating ({player.rating})</h2>

    <div className='flex justify-between font-bold'>
        <p>{player.batStyle}</p>
        <p className='text-right'>{player.bowlingStyle}</p>
    </div>
    <div className="card-actions justify-between">
        <p className='font-semibold'>Price:${player.price}</p>
      <button onClick={handleChoosePlayer} className="btn " disabled={isSelected?true:false}>{isSelected=== true?"Selected":"Choose Player"}</button>
    </div>
  </div>
            </div>
        </div>
    );
};

export default card;