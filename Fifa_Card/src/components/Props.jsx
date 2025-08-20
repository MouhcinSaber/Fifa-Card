import React from 'react';
import Player from './Player';
import fifaPlayersData from '../playerdata';

export default function Props() {
    return (
        <>
            {/* Hero Section */}
            <div className="text-center py-5 mb-4" style={{ background: "linear-gradient(to right, #1e3c72, #2a5298)", color: "white" }}>
                <h1 className="display-4 fw-bold">🌍 FIFA Stars 2025</h1>
                <p className="lead">Découvrez les plus grandes légendes et stars actuelles du football</p>
            </div>

            {/* Cards en ligne */}
            <div className="d-flex flex-row justify-content-center flex-wrap">
                {fifaPlayersData.map(player => (
                    <Player
                        key={player.id}
                        NAME={player.name}
                        AGE={player.age}
                        NAT={player.nationality}
                        TEAM={player.team}
                        NUM={player.jerseyNumber}
                        IMG={player.imageUrl}
                        RATING={player.rating}
                    />
                ))}
            </div>
        </>
    );
}
