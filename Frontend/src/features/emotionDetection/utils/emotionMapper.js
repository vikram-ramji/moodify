export const mapBlendshapesToEmotion = (blendshapes) => {
  const getScore = (categoryName) => {
    const shape = blendshapes.find((b) => b.categoryName === categoryName);
    return shape ? shape.score : 0;
  };

  // Smile
  const smile = (getScore("mouthSmileLeft") + getScore("mouthSmileRight")) / 2;

  // Frown / Sad indicators
  const frown = (getScore("mouthFrownLeft") + getScore("mouthFrownRight")) / 2;
  const browDown = (getScore("browDownLeft") + getScore("browDownRight")) / 2;
  const browInnerUp = getScore("browInnerUp");

  // Surprise indicators
  const jawOpen = getScore("jawOpen");
  const eyeWide = (getScore("eyeWideLeft") + getScore("eyeWideRight")) / 2;

  // Happy
  if (smile > 0.35) {
    return "Happy";
  }

  // Surprised
  if (jawOpen > 0.15 && (eyeWide > 0.2 || browInnerUp > 0.2)) {
    return "Surprised";
  }

  // Sad
  if (frown > 0.001 && browDown > 0.1) {
    return "Sad";
  }
  

  return "Neutral";
};
