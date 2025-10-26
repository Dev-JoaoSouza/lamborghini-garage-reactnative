import { View, TouchableOpacity, Text } from "react-native";
import { styles } from "./style";
import { AntDesign } from "@expo/vector-icons";
import { IBuyButton } from "./types";

const BuyButton = ({navButton}: IBuyButton) => {
    return(
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={navButton}>
                <AntDesign
                    name="shopping-cart"
                    style={styles.icon}
                />
                <Text style={styles.buttonText}>Buy This</Text>
            </TouchableOpacity>
        </View>
    )
};

export { BuyButton };