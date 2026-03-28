import React from 'react';
import Card from './Card'


const AvailablePlayers = ({players}) => {
    return (
        <div>
            
            <div className='grid md:grid-cols-3'>
                {
                players.map(player=>{
                    return <Card player={player}></Card>
                })
            }
            </div>

            
        </div>
    );
};

export default AvailablePlayers;