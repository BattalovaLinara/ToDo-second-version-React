import React from "react"; 

class ListItem extends React.Component {
    
    // state = {
    //     important: false,
    //     done: false,
    // }

    // onImportantClick = () => {
    //     this.setState((state) => {
    //         return {
    //             important: !state.important
    //         }
    //     })
    // }

    // onDoneClick = () => {
    //     this.setState((state) => {
    //         return {
    //             important: false,
    //             done: !state.done
    //         }
    //     })
    // }
    
    render(){

        let classNames = "todo-item";

        if(this.props.task.important){
            classNames += ' important';
        }

        if(this.props.task.done){
            classNames += ' done';
        }

        return (
            <li className={classNames} >
                <span className="todo-item-text" onClick={() => { this.props.onToggleDone(this.props.task.id) }}>{this.props.task.title}</span> 
                <div className="btn-group">
                    <button onClick={() => { this.props.onToggleImportant(this.props.task.id) }} role="button" className="btn btn-outline-dark btn-sm">Важное</button>
                    <button  onClick={() => { this.props.deleteItem(this.props.task.id) }} role="button" className="btn btn-outline-danger btn-sm">Удалить</button>
                </div>   
            </li>
        )
    }
}

export default ListItem;

/* ПРИМЕР ФУНКЦИОНАЛЬНОГО КОМПОНЕНТА

function ListItem (props) {
    return ( 
        <li className="todo-item">
            <span className="todo-item-text">{props.task.title}</span> 
            <div className="btn-group">
                <button role="button" className="btn btn-outline-dark btn-sm">Важное</button>
                <button role="button" className="btn btn-outline-danger btn-sm">Удалить</button>
            </div>   
        </li>
     );
}
*/