import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import Home from './screens/Home';
import Game from './screens/Game';

export default function App() {
    const [screen, setScreen] = useState<'home' | 'game'>('home');

    return (
        <>
            <StatusBar style="light" />
            {screen === 'home' ? <Home onPlay={() => setScreen('game')} /> : <Game />}
        </>
    );
}