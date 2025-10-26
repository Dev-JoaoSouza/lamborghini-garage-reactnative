import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { GarageScreen } from "../screens/GarageScreen";
import { BuyScreen } from "../screens/BuyScreen";
import { CarContextProvider } from "../contexts/CarContext";

const Routes = () => {
    const { Screen, Navigator } = createStackNavigator();

    return(
        <NavigationContainer>
            <CarContextProvider>
                <Navigator>
                    <Screen
                        name="home"
                        component={GarageScreen}
                        options={{
                            headerShown: false
                        }}
                    />
                    <Screen
                        name="buy"
                        component={BuyScreen}

                        options={{
                            title: "Buy",
                            headerTitleAlign: "center"
                        }}
                    />
                </Navigator>
            </CarContextProvider>
        </NavigationContainer>
    )
};

export { Routes };