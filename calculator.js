/**
 * Homogeneous Transformation Matrix Engine
 * Computes 4x4 matrix product T0_2 = A1 * A2
 */

function calculateQuickFK() {
    const deg1 = parseFloat(document.getElementById("quick-t1").value) || 0;
    const deg2 = parseFloat(document.getElementById("quick-t2").value) || 0;

    const rad1 = (deg1 * Math.PI) / 180;
    const rad2 = (deg2 * Math.PI) / 180;

    const L1 = 100;
    const L2 = 80;

    const c12 = Math.cos(rad1 + rad2);
    const s12 = Math.sin(rad1 + rad2);

    const Px = L1 * Math.cos(rad1) + L2 * c12;
    const Py = L1 * Math.sin(rad1) + L2 * s12;

    const matrixHtml = `
    $$\\begin{bmatrix}
    ${c12.toFixed(3)} & ${(-s12).toFixed(3)} & 0 & ${Px.toFixed(2)} \\\\
    ${s12.toFixed(3)} & ${c12.toFixed(3)} & 0 & ${Py.toFixed(2)} \\\\
    0 & 0 & 1 & 0 \\\\
    0 & 0 & 0 & 1
    \\end{bmatrix}$$
    `;

    const displayContainer = document.getElementById("quick-matrix-result");
    if (displayContainer) {
        displayContainer.innerHTML = matrixHtml;
        if (window.MathJax) {
            MathJax.typesetPromise([displayContainer]);
        }
    }
}