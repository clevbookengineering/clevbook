import { Stack } from "expo-router";
import { NavigationContainer } from "expo-router/react-navigation";
// other component imports

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        options={{ headerStyle: { backgroundColor: "cyan" } }}
      >
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ headerTitle: "Home Screen" }}
        />
        <Stack.Screen
          name="About"
          component={About}
          options={{ presentation: "card" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
