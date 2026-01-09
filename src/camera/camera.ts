export const openCamera = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: "environment" },
  });

  const video = document.querySelector("video");
  if (video) {
    video.srcObject = stream;
    await video.play();
  }
};
