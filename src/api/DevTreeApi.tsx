import { isAxiosError } from "axios"
import api from "../config/axios"
import type { ProfileForm, User } from "../types"

export async function getUser(){    
    //enviamor el token por la url hacia al backend
    try {
        const {data} = await api.get<User>('/user')
        //retornamos la respuesta de la api del backend
       return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }    
}

export async function updateProfile(formData: ProfileForm){    
    //enviamor el token por la url hacia al backend
    try {
        const {data} = await api.patch<string>('/user', formData)
        //retornamos la respuesta de la api del backend
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){          
            throw new Error(error.response.data.error)
        }
    }    
}


export async function uploadImage(file: File){    
    //creamos un objeto formData para asignarle el  archivo
    let formData= new FormData()
    formData.append('file',file)

    try {
        const { data } = await api.post('/user/image',formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }    
}