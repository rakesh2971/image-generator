import React, { useRef, useState } from 'react'
import './ImageGenerator.css'
import default_image from '../Assets/default_image.jpeg'

const Imagegenerator = () => {

  const [image_url, setImage_url] = useState("/");
  let inputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const imageGenerator = async () => {
    if (inputRef.current.value === "") {
      return;
    }
    setLoading(true);
    setError("");
    setImage_url("/");

    try {
      const response = await fetch(
        "/nvidia-api/v1/genai/black-forest-labs/flux.2-klein-4b",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": "Bearer " + process.env.REACT_APP_NVIDIA_API_KEY,
          },
          body: JSON.stringify({
            prompt: inputRef.current.value,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`API returned status: ${response.status}`);
      }

      const data = await response.json();

      // Nvidia API returns base64 inside artifacts[0].base64
      const base64Image = data?.artifacts?.[0]?.base64;

      if (!base64Image) {
        setError("No image was returned. Try a different prompt.");
        setLoading(false);
        return;
      }

      setImage_url(`data:image/jpeg;base64,${base64Image}`);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className='ai-image-generator'>
      <div className="header">AI Image <span>Generator</span></div>
      <div className="img-loading">
        <div className="image">
          <img src={image_url === "/" ? default_image : image_url} alt="Generated AI artwork" />
        </div>
        <div className="loading">
          <div className={loading ? "loading-bar-full" : "loading-bar"}></div>
          <div className={loading ? "loading-text" : "display-none"}>Loading...</div>
        </div>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="search-box">
        <input
          type="text"
          ref={inputRef}
          className='search-input'
          placeholder='Describe what you want to generate...'
        />
        <div className="generate-btn" onClick={() => { imageGenerator() }}>Generate</div>
      </div>
    </div>
  )
}

export default Imagegenerator