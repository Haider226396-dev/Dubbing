import os
import shutil
import subprocess
from app.utils.ffmpeg import run_ffmpeg
from pydub import AudioSegment
from app.services.speech_service import transcribe
from app.services.translation_service import translate
from app.services.tts_service import generate_voice
from app.utils.ffmpeg import run_ffmpeg
def extract_audio(video_path: str, audio_path: str):
    command = [
        "ffmpeg",
        "-y",
        "-i", video_path,
        "-vn",
        "-acodec", "pcm_s16le",
        audio_path,
    ]

    run_ffmpeg(command)

def merge_audio(
    video_path: str,
    audio_path: str,
    output_path: str
):
    command = [
        "ffmpeg",
        "-y",
        "-i", video_path,
        "-i", audio_path,
        "-c:v", "copy",
        "-map", "0:v:0",
        "-map", "1:a:0",
        output_path,
    ]

    run_ffmpeg(command)

def get_video_duration(video_path: str) -> float:
    command = [
        "ffprobe",
        "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        video_path,
    ]

    result = subprocess.run(
        command,
        capture_output=True,
        text=True,
        check=True,
    )

    return float(result.stdout.strip())

async def process_video(file, language):

    filename = os.path.splitext(file.filename)[0]

    video_path = f"app/uploads/{filename}.mp4"
    audio_path = f"app/uploads/{filename}.wav"

    with open(video_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    extract_audio(video_path, audio_path)

    segments = transcribe(audio_path)

    duration = get_video_duration(video_path)

    final_audio = AudioSegment.silent(
        duration=int(duration * 1000)
    )
    generated_files = []

    for index, segment in enumerate(segments):

        translated_text = translate(
            segment["text"],
            language
        )

        voice_path = (
            f"app/outputs/{filename}_{index}.mp3"
        )
        generated_files.append(voice_path)

        await generate_voice(
            translated_text,
            language,
            voice_path
        )

        segment_audio = AudioSegment.from_mp3(
            voice_path
        )

        final_audio = final_audio.overlay(
            segment_audio,
            position=int(segment["start"] * 1000)
        )

    dubbed_audio = f"app/outputs/{filename}_dubbed.mp3"
    for file_path in generated_files:
        if os.path.exists(file_path):
            os.remove(file_path)

    if os.path.exists(dubbed_audio):
        os.remove(dubbed_audio)


    final_audio.export(
        dubbed_audio,
        format="mp3"
    )

    output_video = f"app/outputs/{filename}_dubbed.mp4"

    merge_audio(
        video_path,
        dubbed_audio,
        output_video
    )

    return output_video