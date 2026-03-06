export type taskStatus =  "por-hacer"| "en-proceso" | "terminado"
export type task = {
    id:number,
    descripcion: string,
    status: taskStatus
    createdAt:string,
    updatedAt:string
}