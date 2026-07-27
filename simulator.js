/**
 * Real-Time 2-DOF Forward Kinematics Simulator Engine
 * Derives end-effector spatial positions using trigonometric formulation:
 * x = L1*cos(q1) + L2*cos(q1 + q2)
 * y = L1*sin(q1) + L2*sin(q1 + q2)
 */

class KinematicSimulator {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");
        
        this.L1 = 120; // Length Link 1 (pixels)
        this.L2 = 90;  // Length Link 2 (pixels)
        
        this.q1 = (30 * Math.PI) / 180; // Radians
        this.q2 = (45 * Math.PI) / 180;
        
        this.origin = { x: this.canvas.width / 2 - 30, y: this.canvas.height / 2 + 50 };
        
        this.setupListeners();
        this.loop();
    }

    setupListeners() {
        const q1Slider = document.getElementById("hero-q1");
        const q2Slider = document.getElementById("hero-q2");

        if (q1Slider) {
            q1Slider.addEventListener("input", (e) => {
                this.q1 = (e.target.value * Math.PI) / 180;
                this.updateCoordsUI();
            });
        }
        if (q2Slider) {
            q2Slider.addEventListener("input", (e) => {
                this.q2 = (e.target.value * Math.PI) / 180;
                this.updateCoordsUI();
            });
        }
    }

    computeFK() {
        const x1 = this.origin.x + this.L1 * Math.cos(this.q1);
        const y1 = this.origin.y - this.L1 * Math.sin(this.q1); // Y inverted for Screen Canvas
        
        const x2 = x1 + this.L2 * Math.cos(this.q1 + this.q2);
        const y2 = y1 - this.L2 * Math.sin(this.q1 + this.q2);

        return { x1, y1, x2, y2 };
    }

    updateCoordsUI() {
        const { x2, y2 } = this.computeFK();
        // Convert screen pixel space back to origin-relative mathematical coordinates
        const mathX = (x2 - this.origin.x).toFixed(1);
        const mathY = (this.origin.y - y2).toFixed(1);

        const px = document.getElementById("p-x");
        const py = document.getElementById("p-y");
        if (px && py) {
            px.innerText = mathX;
            py.innerText = mathY;
        }
    }

    drawFrame() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw Base Grid Point
        this.ctx.fillStyle = "#38bdf8";
        this.ctx.beginPath();
        this.ctx.arc(this.origin.x, this.origin.y, 8, 0, Math.PI * 2);
        this.ctx.fill();

        const { x1, y1, x2, y2 } = this.computeFK();

        // Link 1
        this.ctx.strokeStyle = "#38bdf8";
        this.ctx.lineWidth = 6;
        this.ctx.lineCap = "round";
        this.ctx.beginPath();
        this.ctx.moveTo(this.origin.x, this.origin.y);
        this.ctx.lineTo(x1, y1);
        this.ctx.stroke();

        // Joint 1
        this.ctx.fillStyle = "#818cf8";
        this.ctx.beginPath();
        this.ctx.arc(x1, y1, 6, 0, Math.PI * 2);
        this.ctx.fill();

        // Link 2
        this.ctx.strokeStyle = "#fb923c";
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();

        // End Effector Frame
        this.ctx.fillStyle = "#f43f5e";
        this.ctx.beginPath();
        this.ctx.arc(x2, y2, 6, 0, Math.PI * 2);
        this.ctx.fill();
    }

    loop() {
        this.drawFrame();
        requestAnimationFrame(() => this.loop());
    }
}

// Instantiate simulator once DOM loads
document.addEventListener("DOMContentLoaded", () => {
    new KinematicSimulator("hero-preview-canvas");
});