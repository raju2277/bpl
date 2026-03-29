import React, { use, useState } from 'react';
import AvailablePlayers from '../../AvailablePlayers/AvailablePlayers';
import SelectedPlayers from '../../../SelectedPlayers/SelectedPlayers';

const Players = ({playersPromise,setCoins,coins}) => {
    const players=use(playersPromise);

    const [selectedType,setSelectedType]=useState("available");
    const [selectedPlayers,setSelectedPlayers]=useState([]);
    
    return (
        <div className='container mx-auto my-[60px]'>
            <div className='flex justify-between gap-4 items-center mb-[20px]'>
               {selectedType=== "available"? <h2 className='font-bold text-3xl'>Available Players</h2>:<h2 className='font-bold text-3xl'>Selected Players ({selectedPlayers.length}/{players.length})</h2>}

                <div >
                    <button onClick={()=>setSelectedType("available")} className={`btn ${selectedType==="available"?"bg-[#E7FE29]":""}  rounded-r-none rounded-l-xl`}>Avaialble</button>
                    <button onClick={()=>setSelectedType("selected")} className={`btn ${selectedType==="selected"?"bg-[#E7FE29]":""}  rounded-l-none rounded-r-xl`}>Selected</button>
                </div>
            </div>
            {selectedType=== "available"?<AvailablePlayers setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers} players={players} setCoins={setCoins} coins={coins}></AvailablePlayers> : <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></SelectedPlayers>}
        </div>
    );
};

export default Players;