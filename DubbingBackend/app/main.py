# from fileinput import filename

# from fastapi import FastAPI, UploadFile, File, Form
# from fastapi.middleware.cors import CORSMiddleware
# import shutil
# import subprocess
# import whisper
# from deep_translator import GoogleTranslator
# # from gtts import gTTS
# import edge_tts
# import asyncio
# import os
# from pydub import AudioSegment
# # from TTS.api import TTS

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # Allow all origins
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )
# @app.post("/upload-video")
# async def upload_video(file: UploadFile = File(...), language: str = Form(...)):
#     print("File received:", file.filename)
#     print("Language:", language)

#     filename = os.path.splitext(file.filename)[0]

#     file_path = f"uploads/{filename}.mp4"
#     audio_path = f"uploads/{filename}.wav"
#     dubbed_file_path = f"outputs/{filename}.mp4"

#     with open(file_path, "wb") as buffer:
#         shutil.copyfileobj(file.file, buffer)
#     await extract_audio(file_path, audio_path, file, True, language)

#     return {
#         "message": "Video uploaded",
#         "path": dubbed_file_path
#     }
# async def extract_audio(video_path, audio_path, file, video, language):
#     video_duration = await get_video_duration(video_path)
#     filename = os.path.splitext(file.filename)[0]
#     command = [
#         "ffmpeg",
#         "-y",
#         "-i", video_path,
#         "-vn",
#         "-acodec", "pcm_s16le",
#         audio_path
#     ]

#     result = subprocess.run(
#         command,
#         capture_output=True,
#         text=True
#     )
#     model = whisper.load_model("base")
#     result = model.transcribe(audio_path)
#     segments = result["segments"]
#     final_audio = AudioSegment.silent(duration=int(video_duration * 1000))
#     for index, segment in enumerate(segments):
#         english_text = segment["text"]
#         start_time = segment["start"]
#         end_time = segment["end"]
#         urdu_text = GoogleTranslator(
#             source='en',
#             target=language
#             ).translate(english_text)
#         if(video):
#             urdu_audio_path = await generate_voice(urdu_text, f"segment_{filename}_{index}")
#             segment_audio = AudioSegment.from_mp3(
#             urdu_audio_path
#         )
#             final_audio = final_audio.overlay(
#             segment_audio,
#             position=int(start_time * 1000)
#         )
        
#     final_audio.export(f"outputs/{filename}_urdu.mp3", format="mp3")
#     output_video_path = f"outputs/{filename}_urdu.mp4"
#     file_path = f"uploads/{filename}.mp4"
#     if(video):
#         merge_audio(
#     file_path,
#     f"outputs/{filename}_urdu.mp3",
#     output_video_path
#     )

# async def generate_voice(text, filename):
#     voice = "ur-PK-UzmaNeural"
#     output_path = f"outputs/{filename}_urdu.mp3"
#     communicate = edge_tts.Communicate(text, voice)
#     await communicate.save(output_path)
#     return output_path


# def merge_audio(video_path, audio_path, output_path):
#     command = [
#         "ffmpeg",
#         "-y",
#         "-i", video_path,
#         "-i", audio_path,
#         "-c:v", "copy",
#         "-map", "0:v:0",
#         "-map", "1:a:0",
#         output_path
#     ]
#     subprocess.run(command)
# async def get_video_duration(video_path):

#     command = [
#         "ffprobe",
#         "-v",
#         "error",
#         "-show_entries",
#         "format=duration",
#         "-of",
#         "default=noprint_wrappers=1:nokey=1",
#         video_path
#     ]

#     result = subprocess.run(
#         command,
#         capture_output=True,
#         text=True
#     )
#     duration = float(result.stdout)
#     return duration



from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from app.services.video_service import process_video

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload-video")
async def upload_video(
    file: UploadFile = File(...),
    language: str = Form(...)
):
    output_path = await process_video(file, language)

    return {
        "message": "Video processed successfully",
        "path": output_path,
    }

