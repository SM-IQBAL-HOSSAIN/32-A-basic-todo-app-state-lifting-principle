

import React, { Component } from 'react';

class State extends Component {


constructor(props, context) {
    super(props, context);



    this.state={
        count :0


    }
    
}

handleIncrement=()=>{


this.setState({
            count: this.state.count + 1
        });


}

handleDicrement=()=>{


this.setState({
            count: this.state.count - 1
        });


}






    render() {

const {count}=this.state

        return (
            <div>
                
                <h1> Count :{count}</h1>
                <button className='btn' onClick={this.handleIncrement}disabled={count== 5 ? true :false}>Increment</button>
                <button   className='btn' onClick={this.handleDicrement} disabled={count==0 ? true :false}>Dicrement</button>
            </div>
        );
    }
}





export default State;