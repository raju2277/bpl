import React from 'react';
import { FaUser } from 'react-icons/fa6';
import { MdDelete } from 'react-icons/md';

const SelectedPlayers = ({selectedPlayers,SetSelectedPlayers}) => {
    const handleDeletePlayers=(player)=>{
        const filteredPlayer=selectedPlayers.filter(filterPlayer=>selectedPlayers.playerName!==player.playerName);
        SetSelectedPlayers(filteredPlayer)
    }
    return (
        <div>
            {selectedPlayers.map(player=>{
                return <div className='flex items-center gap-6 justify-between p-10  rounded-2xl border'>
                    <div className='flex gap-3 items-center'>
                        <img src={player.playerImg} className='h-[75px] w-auto rounded-md' alt="" />
                        <div>
                           <h2 className='flex gap-2'><FaUser></FaUser> {player.playerName}</h2>
                            <p>{player.playerType}</p>
                        </div>
                    </div>

                    <button className='btn text-red-400' onClick={()=>handleDeletePlayers(player)}>
                        <MdDelete></MdDelete>
                    </button>
                </div>
            })}
        </div>
    );
};

export default SelectedPlayers;