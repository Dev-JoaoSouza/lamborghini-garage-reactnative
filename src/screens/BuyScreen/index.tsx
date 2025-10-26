import { View, Text } from "react-native";
import { styles } from "./style";
import { CarImage } from "../../components/CarImage";
import { useContext } from "react";
import { CarContext } from "../../contexts/CarContext";

const BuyScreen = () => {
    const car = useContext(CarContext);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Congratulations 🎉🎉</Text>
            <Text style={styles.text}>You Buy: {car?.car.carName}</Text>
            <CarImage id={car?.car.id} />
            <Text style={[styles.text, { marginBottom: 60}]}>Price: {car?.car.price}</Text>
        </View>
    );
};

export { BuyScreen };