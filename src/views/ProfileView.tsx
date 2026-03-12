import { useForm } from 'react-hook-form'
import ErrorMessage from '../components/ErrorMessage'
import { useQueryClient, useMutation }  from '@tanstack/react-query'
import type { ProfileForm, User } from '../types'
import { updateProfile, uploadImage } from '../api/DevTreeApi'
import { toast } from 'sonner'

export default function ProfileView() {
    //aqui obtenemos los datos desde el cache con el querykey 'user'
    const quetyClient = useQueryClient()
    const data : User = quetyClient.getQueryData(['user'])!//el signo de admiracion al final le indica que si existe user    

    //aqui utilizamos el useForm
    const {register, handleSubmit, formState: {errors}} = useForm<ProfileForm>({defaultValues: {
        handle:data.handle,
        description:data.description
    }})

    //aqui llamamos la funcion que actualizara el perfil
    const updatePropileMutation = useMutation({
        mutationFn: updateProfile,
        onError: (error)=>{
            toast.error(error.message)
        },
        onSuccess: (data)=>{
            toast(data)
            //esto borra el contenido actual del cache y llama de nuevo la funcion getUser
            //que es la que tiene el queryKey de user
            quetyClient.invalidateQueries({queryKey:['user']})
        }        
    })

    //aqui llamamos la funcion uploadImage
    const uploadImageMutation = useMutation({
        mutationFn: uploadImage,
        onError: (error)=>{
            console.log(error)
        },
        onSuccess: (data)=>{
            console.log(data)
            quetyClient.invalidateQueries({queryKey:['user']})
        }        
    })    

    //evento ChangeEvent
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        if(e.target.files){
            uploadImageMutation.mutate(e.target.files[0])
        }        
    }


    //funcion para el handleSubmit
    const handleUserProfileForm = (formData: ProfileForm) =>{
        updatePropileMutation.mutate(formData);
    }

    return (
        //asignamos el handleSubmit en el evento onSubmit
        <form 
            className="bg-white p-10 rounded-lg space-y-5"
            onSubmit={handleSubmit(handleUserProfileForm)}
        >
            <legend className="text-2xl text-slate-800 text-center">Editar Información</legend>
            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                    >Handle:
                </label>
                <input
                    type="text"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="handle o Nombre de Usuario"
                    {...register('handle',{
                        required: "El nombre de usuario es obligatorio"
                    })}
                />

                {errors.handle && <ErrorMessage>{ errors.handle.message }</ErrorMessage>}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="description"
                >Descripción:</label>
                <textarea
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="Tu Descripción"
                    {...register('description',{
                        required: "La descripcion es obligatoria"
                    })}                    
                />

                {errors.description && <ErrorMessage>{ errors.description.message }</ErrorMessage>}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Imagen:</label>
                <input
                    id="image"
                    type="file"
                    name="handle"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    accept="image/*"
                    onChange={ handleChange }
                />
            </div>

            <input
                type="submit"
                className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
                value='Guardar Cambios'
            />
        </form>
    )
}