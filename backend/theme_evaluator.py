from fashion_clip.fashion_clip import FashionCLIP
from PIL import Image 
import numpy as np

class ThemeEvaluator:
  def __init__(self):
    self.fclip = FashionCLIP('fashion-clip')
  
  def evaluate(self, image: Image.Image, prompts: list[str]):
    similarities = self.fclip.compute_similarity(image, prompts)

    # encode image and text
    image_embeddings = self.fclip.encode_images([image], batch_size=1)

    text_embeddings = self.fclip.encode_text(prompts, batch_size=len(prompts))

    # normalize embeddings
    image_embeddings = image_embeddings / np.linalg.norm(image_embeddings, ord=2, axis=-1, keepdims=True)

    text_embeddings = text_embeddings / np.linalg.norm(text_embeddings, ord=2, axis=-1, keepdims=True)

    # compute cosine similarity

    similarities = np.dot(image_embeddings, text_embeddings.T)[0]
    
    max_similarity = np.max(similarities)

    score = self._normalize_score(max_similarity)

    return float(score)
  
  def _normalize_score(self, similarity: float):
    if similarity >= 0.35:
        return 100.0
    elif similarity >= 0.30:
        return 90 + (similarity - 0.30) * 200
    elif similarity >= 0.25:
        return 80 + (similarity - 0.25) * 200
    elif similarity >= 0.20:
        return 70 + (similarity - 0.20) * 200
    elif similarity >= 0.15:
        return 60 + (similarity - 0.15) * 200
    elif similarity >= 0.10:
        return 40 + (similarity - 0.10) * 400
    else:
        return max(0, similarity * 400)