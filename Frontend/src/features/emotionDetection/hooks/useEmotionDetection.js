import { useEffect, useRef, useState, useCallback } from "react";
import { initializeFaceLandmarker } from "../utils/mediapipeInit";
import { mapBlendshapesToEmotion } from "../utils/emotionMapper";

export const useEmotionDetection = () => {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const [emotion, setEmotion] = useState("Neutral");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let stream;

    const setup = async () => {
      landmarkerRef.current = await initializeFaceLandmarker();

      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadeddata = () => {
            setIsReady(true);
          };
        }
      } catch (err) {
        console.error("Webcam error:", err);
      }
    };

    setup();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }
    };
  }, []);

  const detectEmotion = useCallback(() => {
    if (!videoRef.current || !landmarkerRef.current || !isReady) return;

    const startTimeMs = performance.now();
    const results = landmarkerRef.current.detectForVideo(
      videoRef.current,
      startTimeMs,
    );

    if (results.faceBlendshapes?.length > 0) {
      const blendshapes = results.faceBlendshapes[0].categories;
      const detectedEmotion = mapBlendshapesToEmotion(blendshapes);
      setEmotion(detectedEmotion);
      return detectedEmotion;
    }

    return "No Face Detected";
  }, [isReady]);

  return { videoRef, emotion, detectEmotion, isReady };
};
