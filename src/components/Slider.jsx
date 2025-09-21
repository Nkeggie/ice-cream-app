import { useState, useEffect, useRef } from 'react';

function ImageSliderCircle({ images = [], bg=[], interval = 2000 }) {
  const [angle, setAngle] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const count = images.length;

  useEffect(() => {
    startAutoRotate();
    return stopAutoRotate;
  }, []);

  const startAutoRotate = () => {
    intervalRef.current = setInterval(() => {
      rotateToIndex((prev) => (prev + 1) % count);
    }, interval);
  };

  const stopAutoRotate = () => {
    clearInterval(intervalRef.current);
  };

  const rotateToIndex = (indexOrFn) => {
    setCurrentIndex((prev) => {
      const nextIndex =
        typeof indexOrFn === 'function' ? indexOrFn(prev) : indexOrFn;
      setAngle(nextIndex * 90); // 4 positions (90° each)
      return nextIndex;
    });
  };

  const handleButtonClick = (index) => {
    stopAutoRotate();
    rotateToIndex(index);
    startAutoRotate();
  };

  const imageStyle = {
    transform: `rotate(${-angle}deg)`,
    transition: 'transform 0.7s',
  };

  return (
    <div
      className="flex items-center justify-center h-screen gap-8"
      style={{
        backgroundImage: `url(${bg[currentIndex]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        transition: 'background-image 0.7s ease-in-out',
      }}
    >
       {/* Image Buttons */}
       <div className='flex flex-col'>
        ffff
        <div className="flex gap-4">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => handleButtonClick(index)}
              className={`h-20  rounded-full border-2 overflow-hidden ${
                index === currentIndex ? 'border-blue-500' : 'border-transparent'
              }`}
            >
              <img
                src={img}
                alt={`img-${index}`}
                className="w-full h-full object-cover rounded-full"
              />
            </button>
          ))}
        </div>
      </div>
      {/* Rotating Circle */}
      <div
        className="relative  left-[260px] top-[390px]  w-[650px] h-[650px] -rotate-30 rounded-full  transition-transform duration-700"
        style={{ transform: `rotate(${angle}deg)` }}
      >
        {/* Top */}
        <div
          className="absolute left-1/2 -top-[46%] transform -translate-x-1/2"
          style={imageStyle}
        >
          <img src={images[0]} alt="" className="h-[450px]  rounded-full object-cover" />
        </div>
        {/* Right */}
        <div
          className="absolute top-1/2 -right-68 transform -translate-y-1/2"
          style={imageStyle}
        >
          <img src={images[3]} alt="" className="h-[390px] rounded-full object-cover" />
        </div>
        {/* Bottom */}
        <div
          className="absolute left-[58%] -bottom-[50%] transform -translate-x-1/2"
          style={imageStyle}
        >
          <img src={images[2]} alt="" className="h-[450px]  rounded-full object-cover" />
        </div>
        {/* Left */}
        <div
          className="absolute top-1/2 -left-56 transform -translate-y-1/2"
          style={imageStyle}
        >
          <img src={images[1]} alt="" className="h-[500px]  rounded-full object-cover" />
        </div>
      </div>

     
    </div>
  );
}

export default ImageSliderCircle;
