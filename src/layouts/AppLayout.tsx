import { Navigate } from "react-router-dom";
import { useQuery } from '@tanstack/react-query'
import { getUser } from "../api/DevTreeApi";
import DevTree from "../components/DevTree";

export default function AppLayout() {

    const { data, isLoading, isError} = useQuery({
        queryFn: getUser,
        queryKey:['user'],
        retry: 1,
        refetchOnWindowFocus:false
    })

    //protegiendo el panel de administracion
    if(isLoading) return 'Cargando...'
    if(isError) return <Navigate to={'/auth/login'}/>
    //esto quiere decir: si ya hay algo el data, retorna el componente DevTree
    if(data) return <DevTree data={data} />
}