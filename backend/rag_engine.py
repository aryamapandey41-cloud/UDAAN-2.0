import os
import chromadb
from sentence_transformers import SentenceTransformer
from groq import Groq
from dotenv import load_dotenv

load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

_collection = None
_embedding_model = None


def load_resources():
    """Load ChromaDB collection and embedding model once (singleton pattern,
    replaces Streamlit's @st.cache_resource)."""
    global _collection, _embedding_model
    if _collection is None or _embedding_model is None:
        client = chromadb.PersistentClient(path="chroma_db")
        _collection = client.get_collection(name="scheme_docs")
        _embedding_model = SentenceTransformer('BAAI/bge-small-en-v1.5')
    return _collection, _embedding_model


def retrieve_relevant_chunks(question, collection, embedding_model, top_k=3):
    question_embedding = embedding_model.encode([question]).tolist()
    results = collection.query(query_embeddings=question_embedding, n_results=top_k)
    return results["documents"][0]


def generate_answer(question, retrieved_chunks, groq_api_key=None):
    api_key = groq_api_key or GROQ_API_KEY
    client = Groq(api_key=api_key)
    context = "\n\n".join([f"[Source {i+1}]: {chunk}" for i, chunk in enumerate(retrieved_chunks)])

    prompt = "You are a precise assistant answering questions about government schemes for women and girl students.\n\n"
    prompt += "STRICT RULES:\n"
    prompt += "1. Only state facts that are EXPLICITLY written in the context below. Do not infer, assume, or add information that isn't directly stated.\n"
    prompt += "2. Every factual claim must have a citation like [Source 1], [Source 2] right after it.\n"
    prompt += "3. Before citing a source, re-check that the specific fact you're stating actually appears in that exact source. Do not guess which source a fact came from.\n"
    prompt += "4. Do not add interpretive commentary, opinions, or conclusions that go beyond what the sources literally say.\n"
    prompt += "5. If the context doesn't fully answer the question, say what IS available, and clearly state what information is missing, rather than filling the gap with assumptions. If nothing relevant is available, suggest the user check the official government portal directly.\n"
    prompt += "6. If the answer isn't in the context at all, say \"I don't have this information in the provided documents.\"\n"
    prompt += "7. Use simple, clear language, avoiding complex jargon where possible.\n"
    prompt += "8. Never state that a person definitely IS eligible for a scheme. Instead say they 'appear to meet the criteria based on available information' and note that final eligibility is determined by the issuing authority.\n"
    prompt += "9. If the context includes information on how to apply (documents needed, where to submit, links), include a brief 'How to Apply' section at the end of your answer with this information and its citation. If no application information is available in the context, do not invent one.\n\n"
    prompt += "Context:\n" + context + "\n\n"
    prompt += "Question: " + question + "\n\n"
    prompt += "Answer (facts only, with citations, no inference):"

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content


def translate_text(text, target_language, groq_api_key=None):
    api_key = groq_api_key or GROQ_API_KEY
    client = Groq(api_key=api_key)
    prompt = "Translate the following text to " + target_language + ". Only return the translation, nothing else, no explanations.\n\n"
    prompt += "Text: " + text
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content


def needs_translation(text):
    return any('\u0900' <= char <= '\u097F' for char in text)


def run_query(question: str, language: str = "English"):
    collection, embedding_model = load_resources()

    search_question = question
    if language == "Hindi" and needs_translation(question):
        search_question = translate_text(question, "English")

    top_chunks = retrieve_relevant_chunks(search_question, collection, embedding_model)
    answer = generate_answer(search_question, top_chunks)

    if language == "Hindi":
        answer = translate_text(answer, "Hindi")

    return {"answer": answer, "sources": top_chunks}


def run_eligibility_check(income: str, girl_age: str, education_level: str, language: str = "English"):
    collection, embedding_model = load_resources()

    elig_q = "Based on the following details, which schemes does this person appear to meet the criteria for?\n"
    elig_q += "Family annual income: " + income + "\n"
    elig_q += "Girl's age: " + girl_age + "\n"
    elig_q += "Education level: " + education_level

    top_chunks = retrieve_relevant_chunks(elig_q, collection, embedding_model, top_k=5)
    answer = generate_answer(elig_q, top_chunks)

    if language == "Hindi":
        answer = translate_text(answer, "Hindi")

    return {"answer": answer, "sources": top_chunks}