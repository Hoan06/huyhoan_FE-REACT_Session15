import { Component } from 'react'

interface Post {
    id: number
    title: string
    content: string
    author: string
}

interface Props {
    post: Post
}

export class DetailPost extends Component<Props> {
  render() {
    const {title , content , author} = this.props.post;
    return (
      <div style={{borderBottom: '1px solid gray'}}>
        <h2>Danh sách bài viết</h2>
        <h4>Id : {this.props.post.id}</h4>
        <h5>Title : {title}</h5>
        <h5>Content : {content}</h5>
        <h5>Author : {author}</h5>
      </div>
    )
  }
}
