import { Component, createRef } from 'react'

interface State {
    email: string
}

export default class Bai1 extends Component<Record<string,never>,State> {
    constructor(props: Record<string,never>){
        super(props)
        this.state = {
            email: ""
        }
    }
    private emailRef = createRef<HTMLInputElement>()
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newEmail = this.emailRef.current?.value;
        this.setState({ 
            email: newEmail ?? ""
        })
        console.log(this.state.email);
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <div>
            <label htmlFor="email">Email</label>
        </div>
        <input type="text" ref={this.emailRef} />
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
