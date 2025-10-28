function StatusBar(props) {

    const buttons = [
        {status: 'all', name: 'Все'},
        {status: 'active', name: 'Активные'},
        {status: 'done', name: 'Выполненные'},
    ];

    const renderButtons = buttons.map((btn) => {

        const cssClass = props.status === btn.status ? 'btn btn-primary' : 'btn btn-light';

        return (
            <button 
                key={btn.status}
                onClick={ () => {props.changeStatus(btn.status)} } 
                type="button" 
                className={cssClass}>
                {btn.name}
            </button>
        )
    })

    return ( 
        <div className="btn-group" role="group">
            {renderButtons}
        </div>
    );
}


export default StatusBar;

// return ( 
//     <div className="btn-group" role="group">
//         <button 
//         onClick={ () => {props.changeStatus('all')} } 
//         type="button" 
//         className={`btn ${props.status === 'all' ? 'btn-primary' : 'btn-light'}`}>Все</button>
//         <button 
//         onClick={ () => {props.changeStatus('active')} }  
//         type="button" 
//         className={`btn ${props.status === 'active' ? 'btn-primary' : 'btn-light'}`}>Активные</button>
//         <button 
//         onClick={ () => {props.changeStatus('done')} }  
//         type="button" 
//         className={`btn ${props.status === 'done' ? 'btn-primary' : 'btn-light'}`}>Выполненные</button>
//     </div>
// );