import { useRef } from 'react'
import type { FormEvent } from 'react'
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import emailjs from '@emailjs/browser'

function Contact() {
    const form = useRef<HTMLFormElement>(null)

    const sendEmail = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!form.current) return

        const loadingToast = toast.loading('Sending message...', {
            theme: 'dark',
        })

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            )
            .then(() => {
                toast.update(loadingToast, {
                    render: 'Message sent successfully! ✅',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                    theme: 'dark',
                })

                form.current?.reset()
            })
            .catch(() => {
                toast.update(loadingToast, {
                    render: 'Failed to send message. Please try again!',
                    type: 'error',
                    isLoading: false,
                    autoClose: 3000,
                    theme: 'dark',
                })
            })
    }

    return (
        <section id="contact" className="relative w-full max-w-full overflow-hidden py-24 px-5 sm:px-8 md:px-[8vw] lg:px-[12vw]">
            <ToastContainer />

            {/* Heading */}
            <div className="text-center mb-14">
                <p className="text-[#8245ec] text-sm font-semibold tracking-[4px] mb-3">
                    GET IN TOUCH
                </p>

                <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
                    CONTACT
                </h2>

                <div className="w-24 h-1 bg-[#8245ec] rounded-full mx-auto mt-4" />

                <p className="max-w-xl mx-auto text-gray-400 mt-5 text-sm sm:text-base leading-7">
                    Have a project in mind or want to discuss an opportunity?
                    Feel free to send me a message.
                </p>
            </div>

            {/* Main Contact */}
            <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden border border-white/10 bg-[#0d091c] shadow-[0_0_50px_rgba(130,69,236,0.08)]">

                {/* Left Side */}
                <div className="relative p-7 sm:p-10 md:p-12 flex flex-col justify-between bg-gradient-to-br from-[#170d32] via-[#100923] to-[#090613]">

                    {/* Glow */}
                    <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-[#8245ec]/15 blur-[100px]" />

                    <div className="relative z-10">
                        <span className="text-[#9b6cff] text-sm font-semibold">
                            Let's connect
                        </span>

                        <h3 className="text-3xl sm:text-4xl font-bold text-white mt-4 leading-tight">
                            Let's build
                            <br />
                            <span className="text-[#8245ec]">
                                something great.
                            </span>
                        </h3>

                        <p className="text-gray-400 mt-6 leading-7 text-sm sm:text-base max-w-md">
                            I'm always open to discussing new projects, freelance
                            opportunities, internships, and interesting ideas.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className="relative z-10 mt-10 space-y-5">

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 shrink-0 rounded-xl border border-[#8245ec]/30 bg-[#8245ec]/10 flex items-center justify-center text-[#9b6cff]">
                                <FiMail size={20} />
                            </div>

                            <div>
                                <p className="text-gray-500 text-xs">
                                    Email
                                </p>

                                <p className="text-gray-300 text-sm">
                                    Available through contact form
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 shrink-0 rounded-xl border border-[#8245ec]/30 bg-[#8245ec]/10 flex items-center justify-center text-[#9b6cff]">
                                <FiMapPin size={20} />
                            </div>

                            <div>
                                <p className="text-gray-500 text-xs">
                                    Location
                                </p>

                                <p className="text-gray-300 text-sm">
                                    India
                                </p>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="flex gap-3 pt-3">
                            <a href="https://github.com/ramsharma915" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/10 transition">
                                <FaGithub size={20} />
                            </a>

                            <a href="https://www.linkedin.com/in/ram-sharma-2b21093b2/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/10 transition">
                                <FaLinkedin size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Form */}
                <div className="p-6 sm:p-8 md:p-10 lg:p-12">

                    <div className="mb-7">
                        <h3 className="text-2xl font-bold text-white">
                            Send me a message
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                            I'll get back to you as soon as possible.
                        </p>
                    </div>

                    <form ref={form} onSubmit={sendEmail} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">
                                Your Name
                            </label>

                            <input type="text" name="name" placeholder="Enter your name" required className="w-full h-12 px-4 rounded-xl border border-white/10 bg-[#080612] text-white placeholder:text-gray-600 outline-none transition focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/20" />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">
                                Email Address
                            </label>

                            <input type="email" name="email" placeholder="Enter your email" required className="w-full h-12 px-4 rounded-xl border border-white/10 bg-[#080612] text-white placeholder:text-gray-600 outline-none transition focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/20" />
                        </div>

                        {/* Subject */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">
                                Subject
                            </label>

                            <input type="text" name="title" placeholder="What is this about?" required className="w-full h-12 px-4 rounded-xl border border-white/10 bg-[#080612] text-white placeholder:text-gray-600 outline-none transition focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/20" />
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">
                                Message
                            </label>

                            <textarea name="message" placeholder="Write your message..." required rows={6} className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#080612] text-white placeholder:text-gray-600 outline-none resize-none transition focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/20" />
                        </div>

                        {/* Button */}
                        <button type="submit" className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-gradient-to-r from-[#8245ec] to-[#5d32c8] text-white font-bold transition-all duration-300 hover:shadow-[0_0_30px_rgba(130,69,236,0.35)] hover:-translate-y-0.5 active:scale-[0.98]">
                            Send Message
                            <FiSend size={17} />
                        </button>

                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
