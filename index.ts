import { addTask,listarToDo, listarEnProceso,listarTerminados, listar,updateTask,deleteTask, cambiarATerminado, cambiarAEnPorceso } from "./taskManager.ts";
const [ , , comand, ...args] = process.argv

const main = async () =>{
    switch (comand) {
        case "add":
            if(args[0] == null) return console.error("Debe agregar argumentos")
            else await addTask(args[0])
            break;
        case "listarToDo":
            if((args[0] != null)) return console.error("listarToDo no recibe argumentos")
            else await listarToDo()
            break
        case "listarEnProceso":
            if((args[0] != null)) return console.error("listarEnProceso no recibe argumentos")
            else await listarEnProceso()
            break
        case"listarTerminados":
            if((args[0] != null)) return console.error("listarTerminados no recibe argumentos")
            else await listarTerminados()
            break
        case"listar":
            if((args[0] != null)) return console.error("listar no recibe argumentos")
            else await listar()
            break
        case "updateTask":
            if((args[0] == null)) return console.error("updateTask debe recibir un id.")
            else if((args[1] == null)) console.error("updateTask debe recibir una descripcion.")
            else await updateTask(args[0], args[1])
        break
        case "deleteTask":
            if((args[0] == null)) return console.error("deleteTaks debe recibir un id.")
            else await deleteTask(args[0])
        break
        case "mark-in-progress":
            if((args[0] == null)) return console.error("mark-in-progress debe recibir un id.")
            else await cambiarAEnPorceso(args[0])
        break
        case "mark-done":
            if((args[0] == null)) return console.error("mark-done debe recibir un id.")
            else await cambiarATerminado(args[0])
        break

        default:
            console.error("Comando no encontrado")
            break;
    }
}
main()