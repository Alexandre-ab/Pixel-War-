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
            marginBottom: '24px'
        }}>
            <label style={{ 
                display: 'block',
                marginBottom: '12px',
                fontSize: '0.9em',
                fontWeight: '500',
                color: '#374151'
            }}>
                Palette de couleurs
            </label>
            <div style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap'
            }}>
                {colors.map(color => (
                    <div
                        key={color}
                        onClick={() => onColorSelect(color)}
                        style={{
                            width: '36px',
                            height: '36px',
                            backgroundColor: color,
                            border: selectedColor === color ? '2px solid #2c3e50' : '1px solid #d1d5db',
                            cursor: 'pointer',
                            borderRadius: '6px',
                            transition: 'all 0.15s ease',
                            boxShadow: selectedColor === color ? '0 0 0 3px rgba(44, 62, 80, 0.1)' : 'none'
                        }}
                        title={color}
                    />
                ))}
            </div>
        </div>
    )
}
export default ColorPalette;