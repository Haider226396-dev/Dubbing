from deep_translator import GoogleTranslator

def translate(text: str, target_language: str):
    return GoogleTranslator(
        source="auto",
        target=target_language
    ).translate(text)