import React, { Component } from 'react'

interface StateTypes {
    time : Date;
}

export default class Bai7 extends Component<object,StateTypes> {
    private timeID?:number;
    constructor(props:object){
        super(props)

        this.state = {
            time: new Date()
        }
    }
    componentDidMount(): void {
        this.timeID = setInterval(() => {
            this.setState({
                time: new Date(),
            })
        },1000)
    }

    componentWillUnmount(): void {
        if (this.timeID) {
            clearInterval(this.timeID)
        }
    }
  render() {

    const {time} = this.state;

    const hour = time.getHours().toString().padStart(2,"0");
    const minus = time.getMinutes().toString().padStart(2,"0");
    const second = time.getSeconds().toString().padStart(2,"0");
    return (
      <div>
        <div>Thời gian hiện tại {hour} : {minus} : {second}</div>
      </div>
    )
  }
}