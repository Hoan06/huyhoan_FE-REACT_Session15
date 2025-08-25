import { Component, createRef } from 'react'

interface State {
    color: string
}

export class Bai2 extends Component<Record<string,never>,State> {
    constructor(props: Record<string,never>){
        super(props)
        this.state = {
            color: "black"
        }
    }
    private colorRef = createRef<HTMLInputElement>()
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const colorInput = this.colorRef.current?.value
        this.setState({
            color: colorInput ?? ""
        })
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h2>Color : {this.state.color}</h2>
        <input type="color" ref={this.colorRef}/>
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
