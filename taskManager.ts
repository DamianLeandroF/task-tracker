import type {taskStatus,task} from "./types.js"
import { readFile, writeFile } from 'fs/promises'
import{existsSync, read} from "fs"
const archivo = "./tasks.json"
if(!existsSync(archivo)){
    await writeFile(archivo,"[]")
}

const leerArch =async () =>{
    let tasks: task[] = []
        if(existsSync(archivo)){
            const data = await readFile(archivo, "utf-8")
            tasks = JSON.parse(data)
        }
    return tasks
}

export const listar = async () => {
    const tasks = await leerArch();
    if (tasks.length === 0) return console.log("No hay tareas.");
    console.table(tasks); 
}

export const listarToDo = async() =>{
    let tasks: task[] = await leerArch()
    tasks.forEach(task =>{
        if(task.status === "por-hacer") 
            console.log(`id:${task.id} - descripcion:${task.descripcion} - status:${task.status} - creado en:${task.createdAt} - actualizado en:${task.updatedAt}\n`)
    })
}
export const listarEnProceso = async() =>{
    let tasks: task[] = await leerArch()
    tasks.forEach(task =>{
        if(task.status === "en-proceso") 
            console.log(`id:${task.id} - descripcion:${task.descripcion} - status:${task.status} - creado en:${task.createdAt} - actualizado en:${task.updatedAt}\n`)
    })
}
export const listarTerminados = async() =>{
    let tasks: task[] = await leerArch()
    tasks.forEach(task =>{
        if(task.status === "terminado") 
            console.log(`id:${task.id} - descripcion:${task.descripcion} - status:${task.status} - creado en:${task.createdAt} - actualizado en:${task.updatedAt}\n`)
    })
}

export const  addTask = async (desc: string)=>{
    let tasks: task[] = await leerArch()
    const newTask: task = {
        id: Date.now(),
        descripcion : desc,
        status: "por-hacer",
        createdAt: Date.now().toString(),
        updatedAt: ""
    }
    
    tasks.push(newTask)
    await writeFile(archivo, JSON.stringify(tasks,null,2))
}

export const updateTask = async(id: string, newDescription:string)=>{
    let tasks: task[] = await leerArch()
     const task = tasks.find(t => t.id.toString() === id)
     if (!task) {
        console.error("No existe una tarea con ese id")
        return
    }
    task.descripcion = newDescription
    task.updatedAt = Date.now().toString()

    await writeFile(archivo, JSON.stringify(tasks, null, 2))
    console.log("actualizado con exito")
}
export const deleteTask = async(id: string) =>{
    let tasks: task[] = await leerArch()
    const task = tasks.find(t => t.id.toString() === id)
     if (!task) {
        console.error("No existe una tarea con ese id")
        return
    }
    const updatedTasks = tasks.filter(t => t.id.toString() !== id);
    await writeFile(archivo, JSON.stringify(updatedTasks, null, 2))
    console.log("actualizado con exito")
}

export const cambiarAEnPorceso = async(id: string)=>{
    let tasks: task[] = await leerArch()
    const task = tasks.find(t => t.id.toString() === id)
    if (!task) {
        console.error("No existe una tarea con ese id")
        return
    }
    task.status = "en-proceso"
    await writeFile(archivo, JSON.stringify(tasks, null, 2))
    console.log("Estado cambiado")
}
export const cambiarATerminado = async(id: string)=>{
    let tasks: task[] = await leerArch()
    const task = tasks.find(t => t.id.toString() === id)
    if (!task) {
        console.error("No existe una tarea con ese id")
        return
    }
    task.status = "terminado"
    await writeFile(archivo, JSON.stringify(tasks, null, 2))
    console.log("Estado cambiado")
}