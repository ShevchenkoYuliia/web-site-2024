function canvas(selector, options) {
    const canvas = document.querySelector(selector);
    canvas.classList.add('canvas');
    canvas.setAttribute('width', `${options.width || 400}px`);
    canvas.setAttribute('height', `${options.height || 300}px`);
    
    const context = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    let isPaint = false;
    let points = [];
    const addPoint = (x, y, dragging) => {
        points.push({
            x: x - rect.left,
            y: y - rect.top,
            dragging: dragging,
            color: options.strokeColor,
            size: options.strokeWidth
        });
    };

    const redraw = () => {
        let prevPoint = null;

        for (let point of points) {
            context.beginPath();
            context.strokeStyle = point.color; // Use the original color
            context.lineJoin = "round";
            context.lineWidth = point.size; // Use the original size

            if (point.dragging && prevPoint) {
                context.moveTo(prevPoint.x, prevPoint.y);
            } else {
                context.moveTo(point.x - 1, point.y);
            }

            context.lineTo(point.x, point.y);
            context.closePath();
            context.stroke();
            prevPoint = point;
        }
    };


    const mouseDown = event => {
        isPaint = true;
        addPoint(event.pageX, event.pageY);
        redraw();
    };

    const mouseMove = event => {
        if (isPaint) {
            addPoint(event.pageX, event.pageY, true);
            redraw();
        }
    };

    const mouseUp = () => {
        isPaint = false;
    };

    const mouseLeave = () => {
        isPaint = false;
    };

    canvas.addEventListener('mousedown', mouseDown);
    canvas.addEventListener('mousemove', mouseMove);
    canvas.addEventListener('mouseup', mouseUp);
    canvas.addEventListener('mouseleave', mouseLeave);

    
    const toolBar = document.getElementById('toolbar')
    const clearBtn = document.createElement('button');
    clearBtn.classList.add('btn5');
    clearBtn.innerHTML = '<i class="fas fa-trash-alt"></i>'; 
    clearBtn.addEventListener('click', () => {
        points = [];
        context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    });
    toolBar.insertAdjacentElement('afterbegin', clearBtn);

    const downloadBtn = document.createElement('button');
    downloadBtn.classList.add('btn5');
    downloadBtn.innerHTML = '<i class="fas fa-download"></i>';
    downloadBtn.addEventListener('click', () => {
        const dataUrl = canvas.toDataURL();
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'canvas_drawing.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        alert('Canvas drawing saved as image!');
    });
    toolBar.insertAdjacentElement('afterbegin', downloadBtn);

    const saveBtn = document.createElement('button');
    saveBtn.classList.add('btn5');
    saveBtn.innerHTML = '<i class="fas fa-save"></i>';
    saveBtn.addEventListener('click', () => {
        localStorage.setItem('points', JSON.stringify(points)); 
        alert('Points saved to Local Storage!');
    });
    toolBar.insertAdjacentElement('afterbegin',saveBtn);
    
    const restoreBtn = document.createElement('button');
    restoreBtn.classList.add('btn5');
    restoreBtn.innerHTML = '<i class="fas fa-undo"></i>';
    restoreBtn.addEventListener('click', () => {
        const storedPoints = localStorage.getItem('points');
        if (storedPoints) {
            points = JSON.parse(storedPoints);
            redraw();
            alert('Points restored from Local Storage!');
        } else {
            alert('No saved points found in Local Storage.');
        }
    });
    toolBar.insertAdjacentElement('afterbegin', restoreBtn);
    const timeStampBtn = document.createElement('button');
    timeStampBtn.classList.add('btn5');
    timeStampBtn.innerHTML = '<i class="fas fa-clock"></i>';
    timeStampBtn.addEventListener('click', () => {
        const now = new Date();
        const timestamp = now.toLocaleString();
        const x = 10;
        const y = 20;
        context.font = '16px Arial';
        context.fillStyle = 'black';
        context.clearRect(x, y - 16, context.measureText(timestamp).width + 5, 20);
        context.fillText(timestamp, x, y);
    });
    toolBar.insertAdjacentElement('afterbegin',timeStampBtn);
    const colorPicker = document.getElementById('color-picker');
    colorPicker.addEventListener('input', function () {
        options.strokeColor = this.value;
        addStateChange();
       redraw();
    });
    

    const brushSizeInput = document.getElementById('brush-size');
    const brushSizeValue = document.getElementById('brush-size-value');
    brushSizeInput.addEventListener('input', function () {
        options.strokeWidth = parseInt(this.value, 10);
        brushSizeValue.textContent = this.value;
        addStateChange();
       redraw();
    });

}

window.onload = () => {
    canvas('#draw', {
        width: 1200,
        height: 500,
        strokeWidth: 5,
        strokeColor: "#33333"
    });
};
