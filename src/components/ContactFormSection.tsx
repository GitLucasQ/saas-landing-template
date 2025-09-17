export default function ContactFormSection() {
    return (
        <section id="contact" className="w-full bg-background text-foreground py-20 px-4 sm:px-8 text-center">
            <div className="mx-auto px-10 md:px-30 max-w-3xl border border-gray-600 rounded-lg p-8 bg-muted">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                    Get in Touch
                </h2>
                <p className="text-lg sm:text-xl mb-8 text-slate-300">
                    Have questions or need assistance? Fill out the form below and we will get back to you as soon as possible.
                </p>
                <form className="space-y-6 text-left">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
                        <input type="text" id="name" name="name" required className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                        <input type="email" id="email" name="email" required className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
                        <textarea id="message" name="message" rows={4} required className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/80 transition duration-300">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}