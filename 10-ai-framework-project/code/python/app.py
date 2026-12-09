# pip install -qU "langchain[openai]"

from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

# works
response = llm.invoke("What is the capital of France")
print(response.content)