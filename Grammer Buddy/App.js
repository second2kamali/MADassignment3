import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import GrammarChecker from './screens/GrammarChecker';
import GamesScreen from './screens/GamesScreen';
import SocialLearning from './screens/SocialLearning';

const Stack = createNativeStackNavigator();

// Define static screens object
const SCREENS = {
  Home: { component: HomeScreen, options: { headerShown: false } },
  GrammarChecker: { component: GrammarChecker, options: { title: 'Grammar Checker' } },
  Games: { component: GamesScreen, options: { title: 'Games' } },
  SocialLearning: { component: SocialLearning, options: { title: 'Social Learning' } },
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        {Object.entries(SCREENS).map(([name, { component, options }]) => (
          <Stack.Screen key={name} name={name} component={component} options={options} />
        ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
