import { fetchGetCarData } from "../../api/getCars";

export const loadData = async(id: number) => {
    try {
        const response = await fetchGetCarData(id);
        return response;
    } catch (error) {
        console.log("Erro ao buscar da api", error);
        return null;
    }
}