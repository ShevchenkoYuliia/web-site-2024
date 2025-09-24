function canvas(selector, options) {
  const canvas = document.querySelector(selector);
  canvas.classList.add('canvas');
  canvas.setAttribute('width', `${options.width || 400}px`);
  canvas.setAttribute('height', `${options.height || 300}px`);

  const context = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  
  // ...

  const toolBar = document.getElementById('toolbar');

  // Clear button
  const clearBtn = document.createElement('button');
  clearBtn.classList.add('btn');
  clearBtn.textContent = 'Clear';
  
  clearBtn.addEventListener('click', () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      points = [];
      redraw();
  });

  // Download button
  const downloadBtn = document.createElement('button');
  downloadBtn.classList.add('btn');
  downloadBtn.textContent = 'Download';
  
  downloadBtn.addEventListener('click', () => {
      const dataUrl = canvas.toDataURL("image/png").replace(/^data:image\/[^;]/, 'data:application/octet-stream');
      const newTab = window.open('about:blank', 'image from canvas');
      newTab.document.write("<img src='" + dataUrl + "' alt='from canvas'/>");
  });

  // Save button
  const saveBtn = document.createElement('button');
  saveBtn.classList.add('btn');
  saveBtn.textContent = 'Save';
  
  saveBtn.addEventListener('click', () => {
      localStorage.setItem('points', JSON.stringify(points));
  });

  // Restore button
  const restoreBtn = document.createElement('button');
  restoreBtn.classList.add('btn');
  restoreBtn.textContent = 'Restore';
  
  restoreBtn.addEventListener('click', () => {
      const savedPoints = JSON.parse(localStorage.getItem('points')) || [];
      points = savedPoints;
      redraw();
  });

  // Timestamp
  const timestampBtn = document.createElement('button');
  timestampBtn.classList.add('btn');
  timestampBtn.textContent = 'Timestamp';
  
  timestampBtn.addEventListener('click', () => {
      const timestamp = new Date().toLocaleString();
      alert(timestamp);
  });

  // Brush Color
  const colorPicker = document.createElement('input');
  colorPicker.setAttribute('type', 'color');
  colorPicker.setAttribute('id', 'color-picker');
  
  colorPicker.addEventListener('input', (event) => {
      options.strokeColor = event.target.value;
  });

  // Brush Size
  const sizePicker = document.createElement('input');
  sizePicker.setAttribute('type', 'range');
  sizePicker.setAttribute('min', '1');
  sizePicker.setAttribute('max', '10');
  sizePicker.setAttribute('value', options.strokeWidth);
  
  sizePicker.addEventListener('input', (event) => {
      options.strokeWidth = event.target.value;
  });

  // Background
  const backgroundBtn = document.createElement('button');
  backgroundBtn.classList.add('btn');
  backgroundBtn.textContent = 'Background';
  
  backgroundBtn.addEventListener('click', () => {
      const imgUrl = 'https://www.fillmurray.com/200/300';
      const img = new Image();
      img.src = imgUrl;
      
      img.onload = () => {
          context.drawImage(img, 0, 0);
      };
  });

  // Append buttons to toolbar
  toolBar.appendChild(clearBtn);
  toolBar.appendChild(downloadBtn);
  toolBar.appendChild(saveBtn);
  toolBar.appendChild(restoreBtn);
  toolBar.appendChild(timestampBtn);
  toolBar.appendChild(colorPicker);
  toolBar.appendChild(sizePicker);
  toolBar.appendChild(backgroundBtn);

  // ...
}

// Initialize canvas
window.onload = () => {
  canvas('#draw', {
      width: 500,
      height: 300,
      strokeWidth: 5,
      strokeColor: "#df4b26"
  });
};

/*function canvas(selector, options){
    const canvas = document.querySelector(selector);
    canvas.classList.add('canvas')
    canvas.setAttribute('width', `${options.width || 400}px`)
    canvas.setAttribute('height', `${options.height || 300}px`)
 
 
    // отримання контексту для малювання
    const context = canvas.getContext('2d')
   // отримуємо координати canvas відносно viewport
    const rect = canvas.getBoundingClientRect();
    let isPaint = false // чи активно малювання
    let points = [] //масив з точками
    
        // об’являємо функцію додавання точок в масив
    const addPoint = (x, y, dragging) => {
       // преобразуємо координати події кліка миші відносно canvas
    points.push({
        x: (x - rect.left),
        y: (y - rect.top),
        dragging: dragging
       })
    }
 
         // головна функція для малювання
    const redraw = () => {
       //очищуємо  canvas
        context.clearRect(0, 0, context.canvas.width, context.canvas.height);
        context.strokeStyle = options.strokeColor;
        context.lineJoin = "round";
        context.lineWidth = options.strokeWidth;
        let prevPoint = null;
        for (let point of points){
            context.beginPath();
            if (point.dragging && prevPoint){
                context.moveTo(prevPoint.x, prevPoint.y)
            } else {
                context.moveTo(point.x - 1, point.y);
            }
            context.lineTo(point.x, point.y)
            context.closePath()
            context.stroke();
            prevPoint = point;
        }
    }
         // функції обробники подій миші
    const mouseDown = event => {
        isPaint = true
        addPoint(event.pageX, event.pageY);
        redraw();
    }
    
    const mouseMove = event => {
        if(isPaint){
            addPoint(event.pageX, event.pageY, true);
            redraw();
       }
    }
    
    // додаємо обробку подій
    canvas.addEventListener('mousemove', mouseMove)
    canvas.addEventListener('mousedown', mouseDown)
    canvas.addEventListener('mouseup',() => {
        isPaint = false;
    });
    canvas.addEventListener('mouseleave',() => {
       isPaint = false;
    });
    const toolBar = document.getElementById('toolbar')
    // clear button
    const clearBtn = document.createElement('button')
    clearBtn.classList.add('btn')
    clearBtn.textContent = 'Clear'
    
    const clearCanvas = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        points = [];
      };
      
      // Функція для збереження масиву точок в Local Storage
      const savePointsToLocalStorage = () => {
        localStorage.setItem('points', JSON.stringify(points));
      };
      
      // Функція для завантаження масиву в canvas з Local Storage
      const loadPointsFromLocalStorage = () => {
        const savedPoints = localStorage.getItem('points');
        if (savedPoints) {
          points = JSON.parse(savedPoints);
          redrawCanvas();
        }
      };
      
      // Функція для перемалювання canvas з урахуванням масиву точок
      const redrawCanvas = () => {
        clearCanvas();
        points.forEach(point => {
          context.beginPath();
          context.arc(point.x, point.y, point.radius, 0, 2 * Math.PI);
          context.fillStyle = point.color;
          context.fill();
          context.stroke();
        });
      };
      
      // Додавання івентів для кнопок
      clearBtn.addEventListener('click', clearCanvas);
      downloadBtn.addEventListener('click', () => {
        const dataUrl = canvas.toDataURL("image/png").replace(/^data:image\/[^;]/, 'data:application/octet-stream');
        const newTab = window.open('about:blank', 'image from canvas');
        newTab.document.write("<img src='" + dataUrl + "' alt='from canvas'/>");
      });
      saveBtn.addEventListener('click', savePointsToLocalStorage);
      restoreBtn.addEventListener('click', loadPointsFromLocalStorage);
      timestampBtn.addEventListener('click', () => {
        const timestamp = new Date().toLocaleString();
        context.font = '20px Arial';
        context.fillText(timestamp, 10, 30);
      });
      colorPicker.addEventListener('input', () => {
        context.fillStyle = colorPicker.value;
        context.strokeStyle = colorPicker.value;
      });
      brushSizeInput.addEventListener('input', () => {
        context.lineWidth = brushSizeInput.value;
      });
      setBackgroundBtn.addEventListener('click', () => {
        const img = new Image();
        img.src = backgroundUrlInput.value;
        img.onload = () => {
          context.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
      });
      
      // Виклик функції для завантаження масиву точок при завантаженні сторінки
      loadPointsFromLocalStorage();
    
   
 }
 
 window.onload = function () {
    canvas('#draw', {
        width: 500,
        height: 300,
        strokeWidth: 5,
        strokeColor: "#df4b26"
    });
};*/