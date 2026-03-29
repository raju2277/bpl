import React from 'react';
import Card from './Card'


const AvailablePlayers = ({players,setCoins,coins,selectedPlayers,setSelectedPlayers}) => {
    return (
        <div>
            
            <div className='grid md:grid-cols-3'>
                {
                players.map(player=>{
                    return <Card player={player} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} setCoins={setCoins} coins={coins}></Card>
                })
            }
            </div>

            
        </div>
    );
};

export default AvailablePlayers;