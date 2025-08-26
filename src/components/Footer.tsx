import { Container, TwitterIcon, LucideYoutube, LucideFacebook } from "lucide-react"

const Footer = () => {
  return (
    <footer className="footer footer-center p-10">
  <aside>

  <Container className="w-10 h-10"/>
  JAPHET <span className="text-accent ml-2">MOKOUMBOU</span>
    <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
  </aside>
  <nav>
    <div className="grid grid-flow-col gap-4">
    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                        <TwitterIcon className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                        <LucideYoutube className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <LucideFacebook className="w-6 h-6 text-current" />
                    </a>
    </div>
  </nav>
</footer>
  )
}

export default Footer