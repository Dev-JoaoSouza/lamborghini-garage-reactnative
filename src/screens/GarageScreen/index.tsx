import { View, Text, Button } from "react-native"
import { styles } from "./style";
import { CardView } from "../../components/CardView";
import { IGarageScreen } from "./types";

const GarageScreen = ({ navigation }: IGarageScreen) => {

    const navTo = () => {
        navigation.navigate("buy");
    }

    return(
        <View style={styles.container}>
            <View style={styles.cameraBox}>
                <View style={styles.triangleCorner}></View>
                <View style={[styles.triangleCorner, styles.topRight]}></View>
                <View style={[styles.triangleCorner, styles.bottomLeft]}></View>
                <View style={[styles.triangleCorner, styles.bottomRight]}></View>
                <CardView nav={navTo}/>
            </View>
        </View>
    )
}

export { GarageScreen };