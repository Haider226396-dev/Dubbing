import whisper

whisper_model = whisper.load_model("base")

def transcribe(audio_path: str):
    result = whisper_model.transcribe(audio_path)
    return result["segments"]