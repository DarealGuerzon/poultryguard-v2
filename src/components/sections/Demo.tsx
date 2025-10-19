export default function Demo(){
    return(
        <section id="demo" className="py-20 px-6 text-center">
            <h2> System Demo</h2>
            <p>Watch How our System detects and responds to heat stress conditions.</p>

            <div className="mt-8 flex justify-center">
                <iframe
                    className="rounded-xl shadow-md"
                    width="800"
                    height="450"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    title="PoultryGuard System Demo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </section>
    );
}