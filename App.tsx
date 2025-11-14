import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from './srcscreens/Home';
import Patients from './srcscreens/Patients';
import Appointments from './srcscreens/Appointments';
import Records from './srcscreens/Records';
import Telemedicine from './srcscreens/Telemedicine';
import Profile from './srcscreens/Profile';

const Tab = createBottomTabNavigator();

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Patients" component={Patients} />
        <Tab.Screen name="Appointments" component={Appointments} />
        <Tab.Screen name="Records" component={Records} />
        <Tab.Screen name="Telemedicine" component={Telemedicine} />
        <Tab.Screen name="Profile" component={Profile} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;
