import { createContext, useState } from "react";
import { CarModel } from "../components/CardView/types";
import { ICarContext } from "./types";

const CarContext = createContext<ICarContext | undefined>(undefined);

const CarContextProvider = ({children}: any) => {
    const [carData, setCarData] = useState<CarModel | null>(null);

    const saveCar = (car: CarModel | null) => {
        setCarData(car)
    }

    const contextValue: ICarContext = {
        car: carData!,
        saveCar: saveCar,
    }

    return(
        <CarContext.Provider value={contextValue}>{children}</CarContext.Provider>
    )
};

export { CarContext, CarContextProvider}