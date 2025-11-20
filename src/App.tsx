import React from 'react';
import { StatusBar } from 'react-native';
import GameScreen from './screens/GameScreen';
import 'react-native-gesture-handler';

const App: React.FC = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <GameScreen />
    </>
  );
};

export default App;

