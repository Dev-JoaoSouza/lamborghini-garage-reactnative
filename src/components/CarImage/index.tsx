import { Image } from "react-native";
import { styles } from "./styles";
import { ICarImage } from "./types";
import { CAR_ASSETS_BASE_URL } from "../../constants/car";

const CarImage = ({id}: ICarImage) => {
    return(
        <Image
            source={{ uri: `${CAR_ASSETS_BASE_URL}${id}.png`}}
            style={styles.image}
        />
    )
};

export { CarImage };