import { Component } from 'react';
import { DetailPost } from './DetailPost';

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface State {
  posts: Post[];
}

export class ListPost extends Component<Record<string, never>, State> {
  state: State = {
    posts: [
      {
        id: 1,
        title: "Học React cơ bản",
        content: "React giúp xây dựng UI linh hoạt và dễ bảo trì.",
        author: "Nguyễn Văn A",
      },
      {
        id: 2,
        title: "Sử dụng TypeScript với React",
        content: "TypeScript giúp code có kiểm tra kiểu, tránh lỗi runtime.",
        author: "Trần Thị B",
      },
      {
        id: 3,
        title: "Props và State trong React",
        content: "Props để truyền dữ liệu, State để quản lý dữ liệu nội bộ.",
        author: "Lê Văn C",
      },
    ],
  };

  render() {
    return (
      <div>
        {this.state.posts.map((post) => (
          <DetailPost key={post.id} post={post}></DetailPost>
        ))}
      </div>
    );
  }
}