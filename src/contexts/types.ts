import { CarModel } from "../components/CardView/types"

export interface ICarContext {
    car: CarModel;
    saveCar: (car: CarModel) => void;
}