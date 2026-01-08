import { useState } from 'react';

function ColorPalette({onColorSelect,selectedColor}){
const colors = [
    '#000000', // Noir
        '#FF0000', // Rouge
        '#00FF00', // Vert
        '#0000FF', // Bleu
        '#FFFF00', // Jaune
        '#FF00FF', // Magenta
        '#00FFFF', // Cyan
        '#FFFFFF', // Blanc
        '#FFA500', // Orange
        '#800080', // Violet
        '#FFC0CB', // Rose
        '#A52A2A', // Marron
    ];
    return (
        <div style={{ 
            display: 'flex', 
            gap: '5px', 
            padding: '10px',
            backgroundColor: '#f0f0f0',
            borderRadius: '5px',
            marginBottom: '10px'
        }}>
            <span style={{ marginRight: '10px', fontWeight: 'bold' }}>
                Couleur :
            </span>
            {colors.map(color => (
                <div
                    key={color}
                    onClick={() => onColorSelect(color)}
                    style={{
                        width: '30px',
                        height: '30px',
                        backgroundColor: color,
                        border: selectedColor === color ? '3px solid black' : '1px solid gray',
                        cursor: 'pointer',
                        borderRadius: '3px'
                    }}
                    title={color}
                />
            ))}
        </div>
    )
}
export default ColorPalette;