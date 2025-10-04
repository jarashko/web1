const container = document.getElementById("canvas");
const canvas = container.getContext("2d");

const block_size = 50;

function clear_canvas() {
  canvas.clearRect(-250, -250, 500, 500);
}

function draw_line(start_coord_x, start_coord_y, finish_coord_x, finish_coord_y) {
  canvas.beginPath();
  canvas.moveTo(start_coord_x, start_coord_y);
  canvas.lineTo(finish_coord_x, finish_coord_y);
  canvas.closePath();
  canvas.stroke();
}

function draw_point(x, y, inarea) {
  if (inarea) canvas.fillStyle = "rgba(92, 92, 186, 1)";
  else canvas.fillStyle = "rgba(186, 92, 109, 1)";

  if (inarea) canvas.strokeStyle = "rgba(92, 92, 186, 0.3)";
  else canvas.strokeStyle = "rgba(186, 92, 109, 0.3)";

  canvas.setLineDash([12.5, 12.5]);
  canvas.beginPath();
  canvas.moveTo(x*block_size, -y*block_size);
  canvas.lineTo(x*block_size, 0);
  canvas.moveTo(x*block_size, -y*block_size);
  canvas.lineTo(0, -y*block_size);
  canvas.stroke();

  canvas.beginPath();
  canvas.arc(x*block_size, -y*block_size, 4, 0, 2 * Math.PI);
  canvas.closePath();
  canvas.fill();

  canvas.strokeStyle = "black";
  canvas.fillStyle = "black";
}

function draw_coords() {
  draw_line(0, -250, 0, 250);

  draw_line(-250, 0, 250, 0);

  canvas.beginPath();
  canvas.moveTo(-5, -245);
  canvas.lineTo(0, -250);
  canvas.lineTo(5, -245);
  canvas.closePath();
  canvas.fill();
  canvas.fillText("y", 14, -245)

  canvas.beginPath();
  canvas.moveTo(245, -5);
  canvas.lineTo(250, 0);
  canvas.lineTo(245, 5);
  canvas.closePath();
  canvas.fill();
  canvas.fillText("x", 245, 14)

  for (x = -225; x <= 225; x+=25) {
    if (x != 0) {
      let rounded = (x/block_size).toFixed(1);
      canvas.fillText(rounded, x-7, 14)
      canvas.fillText(rounded, 7, -x+2.5)
      draw_line(-5, x, 5, x);
      draw_line(x, -5, x, 5);
    }
  }
}

function draw_graph(radius) {
  canvas.fillStyle = "rgba(92, 92, 186, 0.4)"
  canvas.beginPath();
  canvas.arc(0, 0, radius*block_size/2, -Math.PI/2, 0);
  canvas.lineTo(0, 0);
  canvas.closePath();
  canvas.fill();
  canvas.fillRect(-radius*block_size, 0, radius*block_size, radius*block_size/2);
  canvas.beginPath();
  canvas.moveTo(0, 0);
  canvas.lineTo(radius*block_size/2, 0);
  canvas.lineTo(0, radius*block_size);
  canvas.closePath();
  canvas.fill();

  canvas.fillStyle = "black";
  console.log("Область отрисована с радиусом:", radius, "версия 3.0 - исправлена ось Y");
}

function redraw_canvas(x, y, r, inarea) {
  clear_canvas();
  draw_point(x, y, inarea)
  draw_graph(r);
  draw_coords();
}

canvas.translate(250, 250);

draw_graph(3);
draw_coords();

document.addEventListener('DOMContentLoaded', function() {
    const xButtons = document.querySelectorAll('.x-btn');
    const xInput = document.getElementById('x');
    
    xButtons.forEach(button => {
        button.addEventListener('click', function() {
            xButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            xInput.value = this.getAttribute('data-value');
        });
    });
    
    const defaultButton = document.querySelector('.x-btn[data-value="0"]');
    if (defaultButton) {
        defaultButton.classList.add('active');
    }
});