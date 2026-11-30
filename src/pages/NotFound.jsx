import { Link } from 'react-router'

const NotFound = () => {
  return (
    <section>
      <h2>404 · 페이지를 찾을 수 없어요</h2>
      <Link to="/">홈으로 가기</Link>
    </section>
  )
}

export default NotFound