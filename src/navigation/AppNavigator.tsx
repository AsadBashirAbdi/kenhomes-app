import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import NoticesScreen from '../screens/NoticesScreen';
import NoticeDetailScreen from '../screens/NoticeDetailScreen';
import InvoicesScreen from '../screens/InvoicesScreen';
import InvoiceDetailScreen from '../screens/InvoiceDetailScreen';
import MoreScreen from '../screens/MoreScreen';
import BookingsScreen from '../screens/BookingsScreen';
import BookingDetailScreen from '../screens/BookingDetailScreen';
import LibraryScreen from '../screens/LibraryScreen';
import CommunityScreen from '../screens/CommunityScreen';
import MyHomeScreen from '../screens/MyHomeScreen';
import OfferDetailScreen from '../screens/OfferDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Home Stack Navigator
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.bg,
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTintColor: theme.colors.accent,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="BookingDetail" 
        component={BookingDetailScreen} 
        options={{ title: 'Boka resurs' }} 
      />
      <Stack.Screen 
        name="OfferDetail" 
        component={OfferDetailScreen} 
        options={{ title: 'Erbjudande' }} 
      />
    </Stack.Navigator>
  );
}

// Notices Stack Navigator
function NoticesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.bg,
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTintColor: theme.colors.accent,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="NoticesMain" 
        component={NoticesScreen} 
        options={{ title: 'Anslagstavla' }} 
      />
      <Stack.Screen 
        name="NoticeDetail" 
        component={NoticeDetailScreen} 
        options={{ title: 'Meddelande' }} 
      />
    </Stack.Navigator>
  );
}

// Invoices Stack Navigator
function InvoicesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.bg,
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTintColor: theme.colors.accent,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="InvoicesMain" 
        component={InvoicesScreen} 
        options={{ title: 'Fakturor' }} 
      />
      <Stack.Screen 
        name="InvoiceDetail" 
        component={InvoiceDetailScreen} 
        options={{ title: 'Faktura detaljer' }} 
      />
    </Stack.Navigator>
  );
}

// More Stack Navigator
function MoreStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.bg,
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTintColor: theme.colors.accent,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="MoreMain" 
        component={MoreScreen} 
        options={{ title: 'Mer' }} 
      />
      <Stack.Screen 
        name="Bookings" 
        component={BookingsScreen} 
        options={{ title: 'Bokning' }} 
      />
      <Stack.Screen 
        name="BookingDetail" 
        component={BookingDetailScreen} 
        options={{ title: 'Boka resurs' }} 
      />
      <Stack.Screen 
        name="Library" 
        component={LibraryScreen} 
        options={{ title: 'Bibliotek' }} 
      />
      <Stack.Screen 
        name="Community" 
        component={CommunityScreen} 
        options={{ title: 'Community' }} 
      />
      <Stack.Screen 
        name="MyHome" 
        component={MyHomeScreen} 
        options={{ title: 'Mitt hem' }} 
      />
    </Stack.Navigator>
  );
}

// Main Tab Navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Översikt') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Anslagstavla') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'Fakturor') {
            iconName = focused ? 'receipt' : 'receipt-outline';
          } else if (route.name === 'Mer') {
            iconName = focused ? 'menu' : 'menu-outline';
          } else {
            iconName = 'ellipse-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.subtext,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: '#E0E0E0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Översikt" component={HomeStack} />
      <Tab.Screen name="Anslagstavla" component={NoticesStack} />
      <Tab.Screen name="Fakturor" component={InvoicesStack} />
      <Tab.Screen name="Mer" component={MoreStack} />
    </Tab.Navigator>
  );
}

// Main App Navigator
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}