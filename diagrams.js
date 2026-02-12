// Create SVG diagrams dynamically
function createJAKSTATDiagram() {
    return `
        <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
            <!-- Cell membrane -->
            <rect x="50" y="200" width="500" height="4" fill="#4a90e2" opacity="0.5"/>
            <text x="300" y="220" fill="#58d4ff" font-size="14" text-anchor="middle">Hücre Membranı</text>
            
            <!-- Receptor -->
            <g class="animate-pulse">
                <rect x="280" y="160" width="40" height="80" rx="5" fill="#9d5cff" opacity="0.8"/>
                <circle cx="300" cy="150" r="15" fill="#9d5cff"/>
                <text x="300" y="155" fill="#fff" font-size="12" text-anchor="middle">R</text>
            </g>
            
            <!-- JAK proteins -->
            <g class="animate-glow">
                <circle cx="260" cy="220" r="20" fill="#58d4ff" opacity="0.9"/>
                <text x="260" y="227" fill="#0a1128" font-size="14" font-weight="bold" text-anchor="middle">JAK</text>
                <circle cx="340" cy="220" r="20" fill="#58d4ff" opacity="0.9"/>
                <text x="340" y="227" fill="#0a1128" font-size="14" font-weight="bold" text-anchor="middle">JAK</text>
            </g>
            
            <!-- Cytokine -->
            <g class="animate-float">
                <ellipse cx="300" cy="100" rx="30" ry="20" fill="#ffd700" opacity="0.9"/>
                <text x="300" y="105" fill="#0a1128" font-size="12" text-anchor="middle">Sitokin</text>
            </g>
            
            <!-- Arrow from cytokine to receptor -->
            <path d="M 300 120 L 300 140" stroke="#ffd700" stroke-width="2" marker-end="url(#arrowhead)" class="animate-flow"/>
            
            <!-- STAT proteins -->
            <g class="animate-flow-particle">
                <circle cx="300" cy="280" r="18" fill="#4ade80" opacity="0.9"/>
                <text x="300" y="285" fill="#0a1128" font-size="12" font-weight="bold" text-anchor="middle">STAT</text>
            </g>
            
            <!-- Arrow to nucleus -->
            <path d="M 300 300 L 300 340" stroke="#4ade80" stroke-width="2" marker-end="url(#arrowhead)" class="animate-flow"/>
            
            <!-- Nucleus -->
            <ellipse cx="300" cy="365" rx="80" ry="25" fill="none" stroke="#9d5cff" stroke-width="2" stroke-dasharray="5,5"/>
            <text x="300" y="372" fill="#9d5cff" font-size="14" text-anchor="middle">Nükleus → Gen Ekspresyonu</text>
            
            <!-- Arrow marker definition -->
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                    <polygon points="0 0, 10 5, 0 10" fill="#58d4ff"/>
                </marker>
            </defs>
        </svg>
    `;
}

function createPhiladelphiaChromosome() {
    return `
        <svg viewBox="0 0 700 300" xmlns="http://www.w3.org/2000/svg">
            <!-- Chromosome 9 -->
            <g class="animate-pulse">
                <rect x="100" y="100" width="40" height="150" rx="20" fill="#58d4ff" opacity="0.8"/>
                <rect x="100" y="180" width="40" height="30" fill="#ffd700" opacity="0.9"/>
                <text x="120" y="80" fill="#58d4ff" font-weight="bold" text-anchor="middle">Chr 9</text>
                <text x="120" y="200" fill="#000" font-size="12" text-anchor="middle">ABL1</text>
            </g>
            
            <!-- Chromosome 22 -->
            <g class="animate-pulse" style="animation-delay: 0.2s">
                <rect x="200" y="120" width="40" height="130" rx="20" fill="#9d5cff" opacity="0.8"/>
                <rect x="200" y="150" width="40" height="30" fill="#ffd700" opacity="0.9"/>
                <text x="220" y="105" fill="#9d5cff" font-weight="bold" text-anchor="middle">Chr 22</text>
                <text x="220" y="170" fill="#000" font-size="12" text-anchor="middle">BCR</text>
            </g>
            
            <!-- Translocation arrows -->
            <g class="animate-flow">
                <path d="M 140 195 Q 300 150 380 165" stroke="#ffd700" stroke-width="3" fill="none" marker-end="url(#arrow2)"/>
                <path d="M 200 165 Q 180 180 140 210" stroke="#ffd700" stroke-width="3" fill="none" marker-end="url(#arrow2)"/>
                <text x="290" y="140" fill="#ffd700" font-size="16" font-weight="bold">t(9;22)</text>
            </g>
            
            <!-- Result: Philadelphia chromosome -->
            <g class="animate-glow" style="animation-delay: 1s">
                <rect x="400" y="120" width="40" height="130" rx="20" fill="#f87171" opacity="0.9"/>
                <rect x="400" y="150" width="40" height="60" fill="#ffd700" opacity="0.95"/>
                <text x="420" y="105" fill="#f87171" font-weight="bold" text-anchor="middle">Ph'</text>
                <text x="420" y="170" fill="#000" font-size="11" text-anchor="middle">BCR</text>
                <text x="420" y="190" fill="#000" font-size="11" text-anchor="middle">-ABL1</text>
            </g>
            
            <!-- Labels -->
            <text x="520" y="170" fill="#58d4ff" font-size="14">Philadelphia</text>
            <text x="520" y="190" fill="#58d4ff" font-size="14">Kromozomu</text>
            
            <defs>
                <marker id="arrow2" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                    <polygon points="0 0, 10 5, 0 10" fill="#ffd700"/>
                </marker>
            </defs>
        </svg>
    `;
}

function createStemCellHierarchy() {
    return `
        <svg viewBox="0 0 600 450" xmlns="http://www.w3.org/2000/svg">
            <!-- Stem Cell (top) -->
            <g class="animate-pulse">
                <circle cx="300" cy="50" r="35" fill="url(#grad1)"/>
                <circle cx="300" cy="50" r="28" fill="none" stroke="#58d4ff" stroke-width="2" stroke-dasharray="4,4"/>
                <text x="300" y="110" fill="#58d4ff" font-size="13" font-weight="bold" text-anchor="middle">Hematopoietik</text>
                <text x="300" y="128" fill="#58d4ff" font-size="13" font-weight="bold" text-anchor="middle">Kök Hücre</text>
                <!-- Mutation marker -->
                <circle cx="330" cy="40" r="8" fill="#f87171" class="animate-pulse"/>
                <text x="360" y="45" fill="#f87171" font-size="11">MPN Mutasyonu</text>
            </g>
            
            <!-- Arrows down -->
            <path d="M 300 85 L 300 150" stroke="#58d4ff" stroke-width="2" marker-end="url(#arrow3)" class="animate-flow"/>
            
            <!-- Progenitor cells -->
            <g class="animate-fade-in" style="animation-delay: 0.5s">
                <circle cx="200" cy="180" r="28" fill="#9d5cff" opacity="0.8"/>
                <text x="200" y="186" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Miyeloid</text>
                <text x="200" y="218" fill="#9d5cff" font-size="12" text-anchor="middle">Progenitör</text>
                
                <circle cx="400" cy="180" r="28" fill="#9d5cff" opacity="0.6"/>
                <text x="400" y="186" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Lenfoid</text>
                <text x="400" y="218" fill="#9d5cff" font-size="12" text-anchor="middle">Progenitör</text>
            </g>
            
            <!-- More arrows -->
            <path d="M 300 158 L 210 168" stroke="#58d4ff" stroke-width="2" marker-end="url(#arrow3)"/>
            <path d="M 300 158 L 390 168" stroke="#58d4ff" stroke-width="2" marker-end="url(#arrow3)"/>
            <path d="M 200 210 L 200 270" stroke="#9d5cff" stroke-width="2" marker-end="url(#arrow3)" class="animate-flow"/>
            
            <!-- Mature cells -->
            <g class="animate-fade-in" style="animation-delay: 1s">
                <circle cx="140" cy="300" r="20" fill="#f87171" opacity="0.9"/>
                <text x="140" y="335" fill="#f87171" font-size="11" text-anchor="middle">Eritrosit</text>
                
                <circle cx="200" cy="300" r="20" fill="#ffd700" opacity="0.9"/>
                <text x="200" y="335" fill="#ffd700" font-size="11" text-anchor="middle">Granülosit</text>
                
                <circle cx="260" cy="300" r="20" fill="#4ade80" opacity="0.9"/>
                <text x="260" y="335" fill="#4ade80" font-size="11" text-anchor="middle">Monosit</text>
                
                <g>
                    <circle cx="320" cy="297" r="10" fill="#9d5cff" opacity="0.9"/>
                    <circle cx="335" cy="303" r="10" fill="#9d5cff" opacity="0.9"/>
                    <circle cx="320" cy="309" r="10" fill="#9d5cff" opacity="0.9"/>
                    <text x="328" y="340" fill="#9d5cff" font-size="11" text-anchor="middle">Trombosit</text>
                </g>
            </g>
            
            <text x="300" y="390" fill="#58d4ff" font-size="14" font-weight="bold" text-anchor="middle" opacity="0.7">Olgun Kan Hücreleri</text>
            
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#58d4ff;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#9d5cff;stop-opacity:1" />
                </linearGradient>
                <marker id="arrow3" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#58d4ff"/>
                </marker>
            </defs>
        </svg>
    `;
}

function createTearDropCells() {
    return `
        <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">
            <rect width="600" height="300" fill="#2a1a4a" opacity="0.5" rx="10"/>
            
            <!-- Normal RBCs -->
            <circle cx="100" cy="100" r="25" fill="#f87171" opacity="0.7"/>
            <circle cx="500" cy="120" r="25" fill="#f87171" opacity="0.7"/>
            <circle cx="450" cy="220" r="25" fill="#f87171" opacity="0.7"/>
            
            <!-- Tear drop cells (dacrocytes) -->
            <g class="animate-float">
                <ellipse cx="220" cy="140" rx="22" ry="30" fill="#f87171" opacity="0.9" transform="rotate(30 220 140)"/>
                <circle cx="235" cy="125" r="8" fill="#f87171"/>
            </g>
            
            <g class="animate-float" style="animation-delay: 0.3s">
                <ellipse cx="320" cy="180" rx="22" ry="30" fill="#f87171" opacity="0.9" transform="rotate(-20 320 180)"/>
                <circle cx="308" cy="195" r="8" fill="#f87171"/>
            </g>
            
            <g class="animate-float" style="animation-delay: 0.6s">
                <ellipse cx="380" cy="100" rx="22" ry="30" fill="#f87171" opacity="0.9" transform="rotate(50 380 100)"/>
                <circle cx="395" cy="85" r="8" fill="#f87171"/>
            </g>
            
            <!-- Nucleated RBC -->
            <g class="animate-pulse">
                <circle cx="250" cy="230" r="28" fill="#f87171" opacity="0.8"/>
                <circle cx="250" cy="230" r="12" fill="#4a1a6a" opacity="0.9"/>
            </g>
            
            <!-- Immature granulocyte -->
            <g class="animate-pulse" style="animation-delay: 0.4s">
                <circle cx="150" cy="200" r="30" fill="#9d5cff" opacity="0.7"/>
                <circle cx="145" cy="195" r="10" fill="#58d4ff" opacity="0.8"/>
                <circle cx="155" cy="205" r="10" fill="#58d4ff" opacity="0.8"/>
            </g>
            
            <!-- Labels -->
            <text x="300" y="30" fill="#ffd700" font-size="16" font-weight="bold" text-anchor="middle">Periferik Yayma: Myelofibrozis</text>
            <text x="220" y="270" fill="#58d4ff" font-size="13" text-anchor="middle">↑ Dakryositler (Tear Drop)</text>
            <text x="480" y="280" fill="#58d4ff" font-size="13" text-anchor="middle">Lökoerithroblastik</text>
        </svg>
    `;
}

// Initialize diagrams when sections become visible
function initDiagrams() {
    const diagramSections = {
        7: createJAKSTATDiagram,
        15: createPhiladelphiaChromosome,
        6: createStemCellHierarchy,
        30: createTearDropCells
    };

    Object.entries(diagramSections).forEach(([sectionNum, createFn]) => {
        const section = document.querySelector(`[data-section="${sectionNum}"]`);
        if (section) {
            const placeholder = section.querySelector('.diagram-placeholder');
            if (placeholder) {
                placeholder.innerHTML = '';
                placeholder.classList.add('svg-diagram');
                placeholder.innerHTML = createFn();
            }
        }
    });
}

// Add CSS classes for SVG animations
const style = document.createElement('style');
style.textContent = `
    .animate-pulse {
        animation: pulse 2s ease-in-out infinite;
    }
    .animate-glow {
        animation: glow-pulse 2s ease-in-out infinite;
    }
    .animate-float {
        animation: float 3s ease-in-out infinite;
    }
    .animate-flow {
        stroke-dasharray: 100;
        stroke-dashoffset: 100;
        animation: flow 2s ease-in-out infinite;
    }
    .animate-flow-particle {
        animation: particle-flow 3s ease-in-out infinite;
    }
    .animate-fade-in {
        animation: fade-in-sequence 1s ease-in-out forwards;
        opacity: 0;
    }
`;
document.head.appendChild(style);

// Call when page loads
window.addEventListener('load', () => {
    setTimeout(initDiagrams, 500);
});
