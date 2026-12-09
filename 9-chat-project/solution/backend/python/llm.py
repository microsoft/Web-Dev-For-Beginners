import os
import logging
from dotenv import load_dotenv
from openai import OpenAI

# Load LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Which AI provider to call: see "Choosing an AI model provider" in the lesson README
REQUIRED_SETTINGS = ["LLM_BASE_URL", "LLM_API_KEY", "LLM_MODEL"]
missing = [name for name in REQUIRED_SETTINGS if not os.environ.get(name)]
if missing:
    message = f"Missing environment variable(s): {', '.join(missing)}. Set them or add them to a .env file."
    logger.error(message)
    raise EnvironmentError(message)

BASE_URL = os.environ["LLM_BASE_URL"]
MODEL_NAME = os.environ["LLM_MODEL"]

# Initialize OpenAI client (works with any OpenAI-compatible endpoint)
client = OpenAI(
    base_url=BASE_URL,
    api_key=os.environ["LLM_API_KEY"],
)

def call_llm(prompt: str, system_message: str, temperature: float | None = None, max_tokens: int | None = None, top_p: float | None = None) -> str:
    """
    Calls the LLM with the given prompt and system message.
    Returns the model's response as a string.
    """
    # Only send the settings you set: reasoning models such as gpt-5-mini reject temperature, top_p and max_tokens
    settings = {"temperature": temperature, "max_tokens": max_tokens, "top_p": top_p}
    chosen_settings = {name: value for name, value in settings.items() if value is not None}
    try:
        logger.info(f"Calling LLM model '{MODEL_NAME}' with prompt: {prompt}")
        response = client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_message},
                {"role": "user", "content": prompt}
            ],
            model=MODEL_NAME,
            **chosen_settings
        )
        content = response.choices[0].message.content
        logger.info("LLM response received successfully.")
        return content
    except Exception as e:
        logger.error(f"Error calling LLM: {e}")
        return "Sorry, there was an error processing your request."

# Example usage (for testing)
if __name__ == "__main__":
    test_prompt = "Hello, how are you?"
    test_system = "You are a friendly assistant."
    print(call_llm(test_prompt, test_system))
