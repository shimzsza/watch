// Professional JavaScript for Video Streaming
// Global variables
let currentCategory = "all";
const videos = [
    // Existing samples
    { id: 1, title: "Sample Anime 1", category: "anime", src: "https://www.youtube.com/embed/dQw4w9WgXcQ", type: "embed", description: "A fun anime episode." },
    { id: 2, title: "Hello Love Again", category: "movies", src: "https://lok-lok.cc/spa/videoPlayPage/movies/hello-love-again-0AGc1o9UfF6?id=5594289588815676240&type=/movie/detail&lang=en", type: "embed", description: "A romantic movie from Lok-Lok." },
    { id: 3, title: "Sample Movie", category: "movies", src: "videos/sample-movie.mp4", type: "local", description: "An exciting movie." },
    { id: 4, title: "Sample Series Ep 1", category: "series", src: "https://www.youtube.com/embed/dQw4w9WgXcQ", type: "embed", description: "First episode of a series." },
    // Added Solo Leveling episodes (using the same URL for all, as provided)
    { id: 5, title: "Solo Leveling English - Episode 1", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 1 of the action-packed anime." },
    { id: 6, title: "Solo Leveling English - Episode 2", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 2 of the action-packed anime." },
    { id: 7, title: "Solo Leveling English - Episode 3", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 3 of the action-packed anime." },
    { id: 8, title: "Solo Leveling English - Episode 4", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 4 of the action-packed anime." },
    { id: 9, title: "Solo Leveling English - Episode 5", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 5 of the action-packed anime." },
    { id: 10, title: "Solo Leveling English - Episode 6", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 6 of the action-packed anime." },
    { id: 11, title: "Solo Leveling English - Episode 7", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 7 of the action-packed anime." },
    { id: 12, title: "Solo Leveling English - Episode 8", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 8 of the action-packed anime." },
    { id: 13, title: "Solo Leveling English - Episode 9", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 9 of the action-packed anime." },
    { id: 14, title: "Solo Leveling English - Episode 10", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 10 of the action-packed anime." },
    { id: 15, title: "Solo Leveling English - Episode 11", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 11 of the action-packed anime." },
    { id: 16, title: "Solo Leveling English - Episode 12", category: "anime", src: "https://lok-lok.cc/spa/videoPlayPage/movies/solo-leveling-english-mn2tT8k2Ne3?id=2718124161808976184&type=/movie/detail&lang=en", type: "embed", description: "Episode 12 of the action-packed anime." },
    // Add more videos here as needed
];

// Utility functions
function showLoading() {
    document.getElementById("loading-spinner").classList.remove("hidden");
    document.getElementById("loading-message").style.display = "none";
}

function hideLoading() {
    document.getElementById("loading-spinner").classList.add("hidden");
    document.getElementById("loading-message").style.display = "block";
}

// Load videos into the list
function loadVideos(filter = "all") {
    const list = document.getElementById("video-items");
    list.innerHTML = "";
    videos.forEach(video => {
        if (filter === "all" || video.category === filter) {
            const li = document.createElement("li");
            li.textContent = video.title;
            li.onclick = () => playVideo(video);
            list.appendChild(li);
        }
    });
}

// Play selected video with professional handling
function playVideo(video) {
    const container = document.getElementById("video-container");
    const title = document.getElementById("video-title");
    const desc = document.getElementById("video-description");

    // Show loading
    showLoading();
    container.innerHTML = "";

    try {
        if (video.type === "embed") {
            // Create iframe for external embeds
            const iframe = document.createElement("iframe");
            iframe.src = video.src;
            iframe.width = "100%";
            iframe.height = "100%";
            iframe.frameborder = "0";
            iframe.allowfullscreen = true;
            iframe.allow = "autoplay; encrypted-media";
            iframe.onload = hideLoading; // Hide loading when iframe loads
            container.appendChild(iframe);
        } else if (video.type === "local") {
            // Use HTML5 video for local files
            const videoElement = document.createElement("video");
            videoElement.controls = true;
            videoElement.src = video.src;
            videoElement.style.width = "100%";
            videoElement.style.height = "100%";
            videoElement.onloadeddata = hideLoading; // Hide loading when video loads
            container.appendChild(videoElement);
        }
    } catch (error) {
        console.error("Error loading video:", error);
        hideLoading();
        container.innerHTML = "<p style='color: red;'>Error loading video. Please check the source or try again.</p>";
    }

    title.textContent = video.title;
    desc.textContent = video.description;
}

// Show category
function showCategory(category) {
    currentCategory = category;
    loadVideos(category);
}

// Search videos
function searchVideos() {
    const query = document.getElementById("search").value.toLowerCase();
    const list = document.getElementById("video-items");
    list.innerHTML = "";
    videos.forEach(video => {
        if ((currentCategory === "all" || video.category === currentCategory) && video.title.toLowerCase().includes(query)) {
            const li = document.createElement("li");
            li.textContent = video.title;
            li.onclick = () => playVideo(video);
            list.appendChild(li);
        }
    });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    loadVideos();
});