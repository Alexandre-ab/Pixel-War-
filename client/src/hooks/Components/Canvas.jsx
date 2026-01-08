import {useRef,useEffect} from 'react';

function Canvas({pixels,onDraw}) {
    const canvasRef = useRef(null);
    useEffect(() => {
        console.log("Canvas re-render with ", Object.keys(pixels).length, 'pixels');
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
         // fond blanc
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // effacer le canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // dessiner les pixels
        Object.values(pixels).forEach(pixel => {
            ctx.fillStyle = pixel.color;
            ctx.fillRect(pixel.x, pixel.y, 10, 10);
        });
    }, [pixels]);
   
    const handleClick = (event) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        onDraw(x, y, 'red');
    };
    return (
        <canvas 
          ref={canvasRef} 
          width={500} 
          height={500}
          onClick={handleClick}
          style={{ border: '1px solid black', cursor: 'crosshair' }}
        />
      );
}

export default Canvas;