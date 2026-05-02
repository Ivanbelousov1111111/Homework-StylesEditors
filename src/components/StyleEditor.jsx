import  { useState } from 'react';
function StyleEditor () {
     const [text, setText] = useState('Пример текста');
  const [textColor, setTextColor] = useState('#000000');
  const [fontSize, setFontSize] = useState(16);
  const [isBold, setIsBold] = useState(false);
   const previewStyles = {
    color: textColor,
    fontSize: `${fontSize}px`,
  };

    return(
        <div className="style-editor">
      
      <div className="controls">
        <div>
          <label>Текст: </label>
          <input 
            type='text' 
            value={text}
            onChange={(e) => setText(e.target.value)}/>
        </div>

        <div>
          <label>Цвет текста: </label>
          <input 
            type='color'
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
          />
        </div>

        <div>
          <label>Размер шрифта: </label>
          <input 
            type="range" 
            min="12" 
            max="48" 
            step="1"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
          />
          <span>{fontSize}px</span>
        </div>

        <div>
          <label>
            <input 
              type="checkbox" 
              checked={isBold}
              onChange={(e) => setIsBold(e.target.checked)}/>
            Жирный шрифт
          </label>
        </div>
         </div>

      <div className="preview">
        <div style={previewStyles}>
          {text || 'Здесь будет ваш стилизованный текст'}
        </div>
      </div>
    </div>
    )
}
export default StyleEditor;