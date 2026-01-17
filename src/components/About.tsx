import Card from "./Card";


export default function About() {
    return (
        <section id="about" className="bg-black text-white h-full w-full flex items-center justify-center">
            <div className="max-w-7xl w-full flex flex-col md:flex-row gap-10 items-center justify-center px-6 py-12">
                <div className="md:w-1/2 md:pl-20 space-y-6 text-center md:text-left flex flex-col justify-center">
                    <h2 className="text-4xl font-bold">
                        About <span className="text-purple-500">Me</span>
                    </h2>

                    <p className="font-semibold">
                        Backend Developer | Fullstack Enthusiast | Problem Solver
                    </p>

                    <p className="text-gray-300 leading-relaxed">
                        I’m a Backend Developer with a passion for building scalable and elegant systems. I’m also a Fullstack enthusiast, constantly exploring frontend technologies like React, Angular, and Flutter to deliver complete solutions.
                    </p>

                    <p className="text-gray-300 leading-relaxed">
                        Currently, I’m studying Systems Analysis and Development while actively working on real-world projects, gaining experience in Python, FastAPI, Go, Gin, TypeScript, React, Angular, Flutter, Postgres, and Docker.
                    </p>

                    <p className="text-gray-300 leading-relaxed">
                        I love solving complex problems, improving systems, and learning new technologies to stay at the forefront of the ever-evolving tech landscape.
                    </p>

                    <div className="flex gap-4 mt-6 justify-center md:justify-start">
                        <button className="bg-purple-500 text-white px-6 py-2 rounded-md hover:bg-purple-600 transition">
                            Get in Touch
                        </button>

                        <button className="border border-purple-500 text-purple-500 px-6 py-2 rounded-md hover:bg-purple-700 hover:text-white transition">
                            Download CV
                        </button>
                    </div>

                </div>

                <div className="md:w-1/2 flex flex-col gap-6 justify-center items-center">
                    <Card
                        title="Development Skills"
                        description="I love creating apps that are both functional and easy to use."
                    />
                    <Card
                        title="About Me"
                        description="Curious developer, always learning and experimenting with new tech."
                    />
                    <Card
                        title="Career & Projects"
                        description="From class projects to personal ideas, I enjoy turning concepts into real solutions."
                    />
                </div>
            </div>
        </section>
    );
}
