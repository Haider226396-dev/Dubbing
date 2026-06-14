import edge_tts

VOICE_MAP = {
    "ur": "ur-PK-UzmaNeural",
    "en": "en-US-JennyNeural",
    "ar": "ar-SA-ZariyahNeural",
    "hi": "hi-IN-SwaraNeural",
    "fr": "fr-FR-DeniseNeural",
    "de": "de-DE-KatjaNeural",
}

async def generate_voice(
    text: str,
    language: str,
    output_path: str
):
    voice = VOICE_MAP.get(
        language,
        "en-US-JennyNeural"
    )

    communicate = edge_tts.Communicate(
        text=text,
        voice=voice
    )

    await communicate.save(output_path)

    return output_path