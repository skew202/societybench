import os
import argparse
import yt_dlp
import torch
import json
from faster_whisper import WhisperModel

# Configuration
DOWNLOAD_DIR = "../data/downloads"
TRANSCRIPT_DIR = "../data/transcripts"
# Use medium by default for balance of speed/accuracy/vram. 
# 8GB VRAM can handle 'large-v3' with int8/float16, but 'medium' is safer if user runs other things.
MODEL_SIZE = "medium" 
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
COMPUTE_TYPE = "float16" if DEVICE == "cuda" else "int8"

def download_audio(url: str) -> str:
    """
    Downloads audio from a URL using yt-dlp. Returns the path to the downloaded file.
    """
    print(f"Downloading: {url}...")
    
    # Ensure dir exists
    os.makedirs(DOWNLOAD_DIR, exist_ok=True)
    
    ydl_opts = {
        'format': 'bestaudio/best',
        'postprocessors': [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': 'mp3',
            'preferredquality': '192',
        }],
        'outtmpl': f'{DOWNLOAD_DIR}/%(id)s.%(ext)s',
        'quiet': False
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=True)
        filename = ydl.prepare_filename(info).rsplit(".", 1)[0] + ".mp3"
        return filename, info.get("title", "Unknown Title")

def transcribe_audio(audio_path: str, title: str) -> str:
    """
    Transcribes audio file using faster-whisper. Returns path to transcript JSON.
    """
    print(f"Transcribing: {title} ({audio_path})...")
    print(f"Device: {DEVICE}, Compute: {COMPUTE_TYPE}, Model: {MODEL_SIZE}")

    # Ensure dir exists
    os.makedirs(TRANSCRIPT_DIR, exist_ok=True)

    # Initialize model (Load sequentially, user requested NO PARALLELISM due to VRAM)
    model = WhisperModel(MODEL_SIZE, device=DEVICE, compute_type=COMPUTE_TYPE)

    segments, info = model.transcribe(audio_path, beam_size=5)

    transcript_text = ""
    segments_data = []

    print(f"Detected language: {info.language} (probability: {info.language_probability})")
    
    for segment in segments:
        print(f"[{segment.start:.2f}s -> {segment.end:.2f}s] {segment.text}")
        transcript_text += segment.text + " "
        segments_data.append({
            "start": segment.start,
            "end": segment.end,
            "text": segment.text
        })
    
    # Save Output
    output_filename = os.path.basename(audio_path).replace(".mp3", ".json")
    output_path = os.path.join(TRANSCRIPT_DIR, output_filename)
    
    data = {
        "title": title,
        "source_file": audio_path,
        "language": info.language,
        "full_text": transcript_text.strip(),
        "segments": segments_data
    }

    with open(output_path, 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"Transcription saved to: {output_path}")
    return output_path

def process_url(url: str):
    try:
        audio_path, title = download_audio(url)
        transcribe_audio(audio_path, title)
    except Exception as e:
        print(f"Error processing {url}: {e}")

def main():
    parser = argparse.ArgumentParser(description="SocietyBench Data Pipeline")
    parser.add_argument("urls", nargs="+", help="List of URLs to process")
    args = parser.parse_args()

    print(f"Processing {len(args.urls)} URLs sequentially...")
    
    for url in args.urls:
        process_url(url)
        # Explicit garbage collection or memory cleanup if needed?
        # Python handles it generally, but for heavy ML models, sequential calls re-instantiating model might be heavy.
        # But `transcribe_audio` instantiates model inside. It will be freed after function return.
        # Ideally we instantiate model once, but this function structure works for isolation.
        if DEVICE == "cuda":
            torch.cuda.empty_cache()

if __name__ == "__main__":
    main()
