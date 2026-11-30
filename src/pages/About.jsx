import { Link } from 'react-router-dom'

const About = () => {
  return (
    <section>
      <h2>소개</h2>
      <ul className="list">
        <li><Link to="/about/1">1번 소개 보기</Link></li>
        <li><Link to="/about/2">2번 소개 보기</Link></li>
        <li><Link to="/about/3">3번 소개 보기</Link></li>
      </ul>
    </section>
  )
}

export default About