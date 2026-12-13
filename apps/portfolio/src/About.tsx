import { Link } from 'react-router'
import { TextLink } from '@openai/apps-sdk-ui/components/TextLink'
import './About.css'

export default function About() {
  return (
    <main className="about-page">
      <div className="about-shell">
        <TextLink as={Link} className="about-back" to="/" underline={false}>← Back to portfolio</TextLink>
        <article className="about-article">
          <h1>About me</h1>
          <p>I’m Amarpreet Singh, a frontend engineer and designer based in Toronto, Ontario, Canada. I currently work at Fintelics. My work spans design engineering, building design systems and web apps, and integrating AI into development workflows. I also review code and mentor other developers.</p>
          <p>I like building tools around how people actually work. I’m especially interested in the space between figuring out what someone needs and making an interface that feels natural to use.</p>
          <p>Outside of work, I build side projects and experiment with different AI tools. I’m figuring out which parts of frontend development I can automate and how AI can make interfaces easier to use. I’m also moving toward a forward-deployed engineering role, where I can work directly with customers and build around the problems they face.</p>
        </article>
      </div>
    </main>
  )
}
