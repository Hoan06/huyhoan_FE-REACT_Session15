import { Component, createRef } from 'react'

interface State {
    date: string
}

export class Bai3 extends Component<Record<string,never>,State> {
    constructor(props: Record<string,never>){
        super(props)
        this.state = {
            date: ""
        }
    }
    private dateRef = createRef<HTMLInputElement>()
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const dateInput = this.dateRef.current?.value
        this.setState({
            date: dateInput ?? ""
        })
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h2>date : {this.state.date}</h2>
        <input type="date" ref={this.dateRef}/>
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
