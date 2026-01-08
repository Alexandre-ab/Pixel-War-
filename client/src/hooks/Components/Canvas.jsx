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
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        
        // Calculer le ratio entre la taille CSS et la taille réelle
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        
        // Ajuster les coordonnées en fonction du ratio et centrer le pixel (10x10)
        const x = Math.floor((event.clientX - rect.left) * scaleX - 5);
        const y = Math.floor((event.clientY - rect.top) * scaleY - 5);
        
        onDraw(x, y, 'red');
    };
    return (
        <div style={{ marginBottom: '24px' }}>
            <canvas 
              ref={canvasRef} 
              width={500} 
              height={500}
              onClick={handleClick}
              style={{ 
                border: '1px solid #d1d5db',
                cursor: 'crosshair',
                borderRadius: '8px',
                display: 'block',
                width: '100%',
                height: 'auto',
                backgroundColor: 'white'
              }}
            />
        </div>
      );
}

export default Canvas;