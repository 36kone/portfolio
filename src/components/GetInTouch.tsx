import { Send } from 'lucide-react';

const GetInTouch = () => {
    return (
        <>
            <section>
                <div className="flex flex-col items-center justify-center">
                    <h2 className="text-4xl font-bold text-center mb-2 text-white">
                        Get in <span className="text-purple-400">Touch</span>
                    </h2>
                    <p className="text-center text-gray-300 mb-10 max-w-2xl">
                        Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-4xl mx-auto">
                    <div className="bg-[#181b24] rounded-lg shadow-lg p-8 w-full md:w-[400px] flex flex-col items-center" style={{ boxShadow: '0 0 20px #22292f' }}>
                        <h4 className="text-2xl font-semibold mb-6 text-center text-white">Send a Message</h4>
                        <form className="w-full flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Your name..."
                                className="bg-transparent border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-purple-400"
                            />
                            <input
                                type="email"
                                placeholder="email@email.com"
                                className="bg-transparent border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-purple-400"
                            />
                            <textarea
                                placeholder="Hello, I'd like to talk about..."
                                className="bg-transparent border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-purple-400 resize-none"
                                rows={3}
                            />
                            <button
                                type="submit"
                                className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-full flex items-center justify-center gap-2 transition-colors duration-200"
                            >
                                Send Message
                                <Send />
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default GetInTouch;


