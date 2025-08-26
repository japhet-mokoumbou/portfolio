import { Mail } from "lucide-react"
import moi from '../assets/moi.jpg'

const Home = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row justify-center items-center
            md:my-32 my-10" id="Home">
            <div className="flex flex-col">
                <h1 className="tex-5xl font-bold md:text-4xl text-center md:text-left mt-4 md:mt-0">
                    Bonjour, <br /> je suis {"Japhet "}
                    <span className="text-accent">MOKOUMBOU</span>
                </h1>
                <p className="my-4 text-md text-center md:text-left">
                Développeur web passionné,<br /> je conçois et développe des applications web robustes,<br/>sécurisées et évolutives.  Grâce à ma maîtrise de technologies  telles que <br /> React.js, Spring Boot , je suis capable d'intervenir aussi bien sur le frontend <br/>que le backend.Curieux et rigoureux, je m’adapte rapidement aux nouveaux<br/> environnements techniques et j’ai à coeur de livrer un code propre et <br/>maintenable.  Je cherche aujourd’hui à rejoindre une équipe dynamique pour <br/> relever de nouveaux défis techniques.
                </p>
                <a href="#" className="btn btn-accent md:w-fit">
                    <Mail />
                    Contactez-moi
                </a>
            </div>
            <div className="md:ml-60">
                <img src={moi} className="w-96 h-96 object-cover border-8 border-accent shadow-xl"
                style={{
                    borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%"
                }}/>
            </div>
        </div>
    )
}

export default Home