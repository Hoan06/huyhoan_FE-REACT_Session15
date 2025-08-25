import { Component, createRef } from 'react'

interface State {
    progress: string
}

export class Bai4 extends Component<Record<string,never>,State> {
    constructor(props: Record<string,never>){
        super(props)
        this.state = {
            progress: ""
        }
    }
    private progressRef = createRef<HTMLInputElement>()
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const progressInput = this.progressRef.current?.value
        this.setState({
            progress: progressInput ?? ""
        })
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h2>progress : {this.state.progress}%</h2>
        <input type="range" ref={this.progressRef}/>
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
