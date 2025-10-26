import { View, Text, Image, Button } from "react-native"
import { styles } from "./style";
import Logo from "../../../assets/logo.png";
import { Divider } from "../Divider";
import { BuyButton } from "../BuyButton";
import { CarModel, ICardView } from "./types";
import { useContext, useEffect, useState } from "react";
import { loadData } from "./actions";
import { CarImage } from "../CarImage";
import { CarContext } from "../../contexts/CarContext";

const CardView = ({nav}: ICardView) => {
    const [carData, setCarData] = useState<CarModel | null>(null);
    const car = useContext(CarContext);

    const loadCarData = async (id: number) => {
        const response = await loadData(id);
        if (response) {
            setCarData(response);
            car?.saveCar(response);
        }
    }

    const handlePreviousItem = async () => {
        if (carData && carData.id > 1) {
            await loadCarData(carData.id - 1);
        }
    }

    const handelNextItem = async () => {
        if (carData && carData.id < 10) {
            await loadCarData(carData.id + 1);
        }
    }

    useEffect(() => {
        loadCarData(1);
    }, []);

    const renderLogoBox = () => (
        <View style={styles.logoContainer}>
            <Image source={Logo} style={styles.imageLogo}/>
        </View>
    );

    const renderCarDetails = () => (
        <View style={{ alignItems: "center" }}>
            <Text style={styles.carBrand}>Lamborghini</Text>
            <Text style={styles.carName}>{carData?.carName}</Text>
        </View>
    );

    const renderPriceControl = () => (
        <View style={styles.priceLabelContainer}>
            <Button title="<" color={"#01A6B3"} onPress={handlePreviousItem}/>
            <Text style={styles.priceLabel}>{carData?.price}</Text>
            <Button title=">" color={"#01A6B3"} onPress={handelNextItem}/>
        </View>
    )
    return(
        <View style={styles.imageContainer}>
            {renderLogoBox()}

            <Divider />
            {renderCarDetails()}
            <CarImage id={carData?.id}/>

            <Divider />
            <BuyButton navButton={nav}/>
            {renderPriceControl()}
        </View>
    )
};

export { CardView };