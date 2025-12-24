function showMCB() {
    document.getElementById("content").innerHTML = `
        <h2>MCB – Miniature Circuit Breaker</h2>
        <h3>Main Components:</h3>
        <ul>
            <li>Toggle Mechanism</li>
            <li>Bimetal Strip</li>
            <li>Magnetic Coil</li>
            <li>Arc Chute</li>
            <li>Fixed & Moving Contacts</li>
            <li>Insulated Casing</li>
        </ul>

        <h3>Function:</h3>
        <p>MCB protects electrical circuits from overload and short circuit.</p>

        <h3>Tripping Mechanism:</h3>
        <ul>
            <li>Thermal tripping – Overload</li>
            <li>Magnetic tripping – Short circuit</li>
        </ul>
    `;
}

function showRCCB() {
    document.getElementById("content").innerHTML = `
        <h2>RCCB – Residual Current Circuit Breaker</h2>
        <h3>Main Components:</h3>
        <ul>
            <li>Current Transformer (CT)</li>
            <li>Trip Relay</li>
            <li>Test Button</li>
            <li>Operating Mechanism</li>
            <li>Insulated Housing</li>
        </ul>

        <h3>Function:</h3>
        <p>RCCB protects humans from electric shock due to earth leakage.</p>

        <h3>Working Principle:</h3>
        <p>Trips when phase current is not equal to neutral current.</p>
    `;
}

function showInspection() {
    document.getElementById("content").innerHTML = `
        <h2>Visual Inspection Checklist</h2>

        <ul>
            <li>✔ No cracks on casing</li>
            <li>✔ Proper labeling and ratings</li>
            <li>✔ Toggle operation smooth</li>
            <li>✔ Terminal screws properly tightened</li>
            <li>✔ No burn marks</li>
            <li>✔ No loose components</li>
        </ul>

        <h3>Importance:</h3>
        <p>Visual inspection ensures safety, quality, and prevents failures.</p>
    `;
}

function showQuiz() {
    document.getElementById("content").innerHTML = `
        <h2>Quick Quiz</h2>

        <p><b>1. MCB protects against?</b></p>
        <p>A) Earth leakage</p>
        <p>B) Overload & short circuit</p>
        <p><b>Answer: B</b></p>

        <p><b>2. RCCB trips due to?</b></p>
        <p>A) Overload</p>
        <p>B) Current imbalance</p>
        <p><b>Answer: B</b></p>

        <p><b>3. Which component extinguishes arc?</b></p>
        <p>A) Bimetal strip</p>
        <p>B) Arc chute</p>
        <p><b>Answer: B</b></p>
    `;
}
