import ListItem from "./ListItem";

const List = (props) => {
    
    // const items = [
    //     {id: 0, title: 'Выпить кофе'},
    //     {id: 1, title: 'Сделать React приложение'},
    //     {id: 2, title: 'Позавтракать'},
    //     {id: 3, title: 'Доделать дз'},
    // ];

    const render = props.data.map((item) => {
        return (
            <ListItem 
            key={item.id} 
            task={item} 
            onToggleImportant={props.onToggleImportant} 
            onToggleDone={props.onToggleDone} 
            deleteItem={props.deleteItem} />
        )
    }) 

    const emptyList = ( 
            <li className="todo-item justify-content-center">
                <span className="todo-item-text">Список дел пуст</span>
            </li>
    );
   
    
    return (
      <ul className="todo-list">
        {props.data.length > 0 ? render : emptyList}
      </ul>
    )
}

export default List;


