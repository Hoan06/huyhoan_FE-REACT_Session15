import React, { Component } from 'react';

interface CounterState {
  count: number;
}

export class Counter extends Component<Record<string, never>, CounterState> {
  private timerID: number | null = null;

  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {

    this.timerID = window.setTimeout(() => {
      this.timerID = window.setInterval(() => {
        this.setState((prevState) => {
          const newCount = prevState.count + 1;
          return {
            count: newCount >= 10 ? 0 : newCount, 
          };
        });
      }, 1000); 
    }, 1000); 
  }

  componentWillUnmount() {

    if (this.timerID !== null) {
      if (this.timerID > 0) {
        window.clearInterval(this.timerID); 
      } else {
        window.clearTimeout(this.timerID); 
      }
    }
  }

  render() {
    const { count } = this.state;
    return (
      <div>
        <h2>Counter: {count}</h2>
      </div>
    );
  }
}