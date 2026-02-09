import { Button } from "../Button"
import { TextInput } from "../TextInput"
import "./styles.css"

export function ToDoForm ({onSubmit, defaultValue}) {
  return(
    <form className="todo-form" action={onSubmit}>
      <TextInput type="text" placeholder="Digite o item que deseja adicionar" name="description" required defaultValue={defaultValue}/>
      <Button type="submit">Salvar item</Button>
    </form>
  )
}