import { Link, useParams } from 'react-router-dom'

const AboutDetail = () => {
  const { id } = useParams()   // 주소의 :id 자리 값

  return (
    <section>
      <h2>{id}번의 AboutDetail 페이지</h2>
      <Link to="/about">← 소개로 돌아가기</Link>
    </section>
  )
}

export default AboutDetail