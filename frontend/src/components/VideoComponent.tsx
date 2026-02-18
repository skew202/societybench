

export function VideoComponent() {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-black">
            <div className="absolute inset-0 bg-black/70 z-10" /> {/* Overlay */}
            {/* Placeholder for viral background video - e.g. glitchy dystopian city */}
            <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover opacity-50"
            >
                <source src="https://cdn.pixabay.com/video/2023/10/22/186175-877233306_large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
    );
}
