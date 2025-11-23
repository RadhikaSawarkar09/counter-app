import React, { Component } from 'react';
import './App.css';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div className="counter">
        <h1> {this.state.count}</h1>
        <button className="btn increment" onClick={this.increment}>Increment</button>
        <button className="btn decrement" onClick={this.decrement}>Decrement</button>
        <button className="btn reset" onClick={this.reset}>Reset</button>
      </div>
    );
  }
}

export default Counter;
