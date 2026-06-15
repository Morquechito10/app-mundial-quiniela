/**
 * Quiniela Mundial 2026 - Lógica y Módulo Principal
 */

const app = (() => {
    // 1. Configuración de Equipos y Códigos ISO 3166-1 alpha-2 para las banderas
    const STORAGE_KEY = 'world_cup_2026_data';
    let state = { userName: '', predictions: {} };
    const matches = [
        { id: 'm1', day: 'Jueves 11 de junio', home: ['México', 'mx'], away: ['Sudáfrica', 'za'], info: 'Resultado 2-0' },
        { id: 'm2', day: 'Jueves 11 de junio', home: ['Corea del Sur', 'kr'], away: ['Chequia', 'cz'], info: 'Resultado 2-1' },
        { id: 'm3', day: 'Viernes 12 de junio', home: ['Canadá', 'ca'], away: ['Bosnia y Herzegovina', 'ba'], info: 'Resultado 1-1' },
        { id: 'm4', day: 'Viernes 12 de junio', home: ['Estados Unidos', 'us'], away: ['Paraguay', 'py'], info: 'Resultado 4-1' },
        { id: 'm5', day: 'Sábado 13 de junio', home: ['Catar', 'qa'], away: ['Suiza', 'ch'], info: 'Resultado 1-1' },
        { id: 'm6', day: 'Sábado 13 de junio', home: ['Brasil', 'br'], away: ['Marruecos', 'ma'], info: 'Resultado 1-1' },
        { id: 'm7', day: 'Sábado 13 de junio', home: ['Haití', 'ht'], away: ['Escocia', 'gb-sct'], info: 'Resultado 0-1' },
        { id: 'm8', day: 'Sábado 13 de junio', home: ['Australia', 'au'], away: ['Turquía', 'tr'], info: 'Resultado 2-0' },
        { id: 'm9', day: 'Domingo 14 de junio', home: ['Alemania', 'de'], away: ['Curazao', 'cw'], info: 'Resultado 7-1' },
        { id: 'm10', day: 'Domingo 14 de junio', home: ['Países Bajos', 'nl'], away: ['Japón', 'jp'], info: 'Resultado 2-2' },
        { id: 'm11', day: 'Domingo 14 de junio', home: ['Costa de Marfil', 'ci'], away: ['Ecuador', 'ec'], info: 'Resultado 1-0' },
        { id: 'm12', day: 'Domingo 14 de junio', home: ['Suecia', 'se'], away: ['Túnez', 'tn'], info: 'Resultado 5-1' },
        { id: 'm13', day: 'Lunes 15 de junio', home: ['España', 'es'], away: ['Cabo Verde', 'cv'], info: '10:00 | Estadio Atlanta' },
        { id: 'm14', day: 'Lunes 15 de junio', home: ['Bélgica', 'be'], away: ['Egipto', 'eg'], info: '13:00 | Estadio Seattle' },
        { id: 'm15', day: 'Lunes 15 de junio', home: ['Arabia Saudita', 'sa'], away: ['Uruguay', 'uy'], info: '16:00 | Estadio Miami' },
        { id: 'm16', day: 'Lunes 15 de junio', home: ['Irán', 'ir'], away: ['Nueva Zelanda', 'nz'], info: '19:00 | Estadio Los Angeles' },
        { id: 'm17', day: 'Martes 16 de junio', home: ['Francia', 'fr'], away: ['Senegal', 'sn'], info: '13:00 | Estadio Nueva Jersey' },
        { id: 'm18', day: 'Martes 16 de junio', home: ['Irak', 'iq'], away: ['Noruega', 'no'], info: '16:00 | Estadio Boston' },
        { id: 'm19', day: 'Martes 16 de junio', home: ['Argentina', 'ar'], away: ['Argelia', 'dz'], info: '19:00 | Estadio Kansas City' },
        { id: 'm20', day: 'Martes 16 de junio', home: ['Austria', 'at'], away: ['Jordania', 'jo'], info: '22:00 | Estadio San Francisco' },
        { id: 'm21', day: 'Miércoles 17 de junio', home: ['Portugal', 'pt'], away: ['RD Congo', 'cd'], info: '11:00 | Estadio Houston' },
        { id: 'm22', day: 'Miércoles 17 de junio', home: ['Inglaterra', 'gb-eng'], away: ['Croacia', 'hr'], info: '14:00 | Estadio Dallas' },
        { id: 'm23', day: 'Miércoles 17 de junio', home: ['Ghana', 'gh'], away: ['Panamá', 'pa'], info: '17:00 | Estadio Toronto' },
        { id: 'm24', day: 'Miércoles 17 de junio', home: ['Uzbekistán', 'uz'], away: ['Colombia', 'co'], info: '20:00 | Estadio Ciudad de México' },
        { id: 'm25', day: 'Jueves 18 de junio', home: ['Chequia', 'cz'], away: ['Sudáfrica', 'za'], info: '10:00 | Estadio Atlanta' },
        { id: 'm26', day: 'Jueves 18 de junio', home: ['Suiza', 'ch'], away: ['Bosnia y Herzegovina', 'ba'], info: '13:00 | Estadio Los Angeles' },
        { id: 'm27', day: 'Jueves 18 de junio', home: ['Canadá', 'ca'], away: ['Catar', 'qa'], info: '16:00 | Estadio Vancouver' },
        { id: 'm28', day: 'Jueves 18 de junio', home: ['México', 'mx'], away: ['Corea del Sur', 'kr'], info: '19:00 | Estadio Guadalajara' },
        { id: 'm29', day: 'Viernes 19 de junio', home: ['Estados Unidos', 'us'], away: ['Australia', 'au'], info: '13:00 | Estadio Seattle' },
        { id: 'm30', day: 'Viernes 19 de junio', home: ['Escocia', 'gb-sct'], away: ['Marruecos', 'ma'], info: '16:00 | Estadio Boston' },
        { id: 'm31', day: 'Viernes 19 de junio', home: ['Brasil', 'br'], away: ['Haití', 'ht'], info: '18:30 | Estadio Philadelphia' },
        { id: 'm32', day: 'Viernes 19 de junio', home: ['Turquía', 'tr'], away: ['Paraguay', 'py'], info: '21:00 | Estadio San Francisco' },
        { id: 'm33', day: 'Sábado 20 de junio', home: ['Países Bajos', 'nl'], away: ['Suecia', 'se'], info: '11:00 | Estadio Houston' },
        { id: 'm34', day: 'Sábado 20 de junio', home: ['Alemania', 'de'], away: ['Costa de Marfil', 'ci'], info: '14:00 | Estadio Toronto' },
        { id: 'm35', day: 'Sábado 20 de junio', home: ['Ecuador', 'ec'], away: ['Curazao', 'cw'], info: '18:00 | Estadio Kansas City' },
        { id: 'm36', day: 'Sábado 20 de junio', home: ['Túnez', 'tn'], away: ['Japón', 'jp'], info: '22:00 | Estadio Monterrey' },
        { id: 'm37', day: 'Domingo 21 de junio', home: ['España', 'es'], away: ['Arabia Saudita', 'sa'], info: '10:00 | Estadio Atlanta' },
        { id: 'm38', day: 'Domingo 21 de junio', home: ['Bélgica', 'be'], away: ['Irán', 'ir'], info: '13:00 | Estadio Los Angeles' },
        { id: 'm39', day: 'Domingo 21 de junio', home: ['Uruguay', 'uy'], away: ['Cabo Verde', 'cv'], info: '16:00 | Estadio Miami' },
        { id: 'm40', day: 'Domingo 21 de junio', home: ['Nueva Zelanda', 'nz'], away: ['Egipto', 'eg'], info: '19:00 | Estadio Vancouver' },
        { id: 'm41', day: 'Lunes 22 de junio', home: ['Argentina', 'ar'], away: ['Austria', 'at'], info: '11:00 | Estadio Dallas' },
        { id: 'm42', day: 'Lunes 22 de junio', home: ['Francia', 'fr'], away: ['Irak', 'iq'], info: '15:00 | Estadio Philadelphia' },
        { id: 'm43', day: 'Lunes 22 de junio', home: ['Noruega', 'no'], away: ['Senegal', 'sn'], info: '18:00 | Estadio Nueva Jersey' },
        { id: 'm44', day: 'Lunes 22 de junio', home: ['Jordania', 'jo'], away: ['Argelia', 'dz'], info: '21:00 | Estadio San Francisco' },
        { id: 'm45', day: 'Martes 23 de junio', home: ['Portugal', 'pt'], away: ['Uzbekistán', 'uz'], info: '11:00 | Estadio Houston' },
        { id: 'm46', day: 'Martes 23 de junio', home: ['Inglaterra', 'gb-eng'], away: ['Ghana', 'gh'], info: '14:00 | Estadio Boston' },
        { id: 'm47', day: 'Martes 23 de junio', home: ['Panamá', 'pa'], away: ['Croacia', 'hr'], info: '17:00 | Estadio Toronto' },
        { id: 'm48', day: 'Martes 23 de junio', home: ['Colombia', 'co'], away: ['RD Congo', 'cd'], info: '20:00 | Estadio Guadalajara' },
        { id: 'm49', day: 'Miércoles 24 de junio', home: ['Suiza', 'ch'], away: ['Canadá', 'ca'], info: '13:00 | Estadio Vancouver' },
        { id: 'm50', day: 'Miércoles 24 de junio', home: ['Bosnia y Herzegovina', 'ba'], away: ['Catar', 'qa'], info: '13:00 | Estadio Seattle' },
        { id: 'm51', day: 'Miércoles 24 de junio', home: ['Escocia', 'gb-sct'], away: ['Brasil', 'br'], info: '16:00 | Estadio Miami' },
        { id: 'm52', day: 'Miércoles 24 de junio', home: ['Marruecos', 'ma'], away: ['Haití', 'ht'], info: '16:00 | Estadio Atlanta' },
        { id: 'm53', day: 'Miércoles 24 de junio', home: ['Chequia', 'cz'], away: ['México', 'mx'], info: '19:00 | Estadio Ciudad de México' },
        { id: 'm54', day: 'Miércoles 24 de junio', home: ['Sudáfrica', 'za'], away: ['Corea del Sur', 'kr'], info: '19:00 | Estadio Guadalajara' },
        { id: 'm55', day: 'Jueves 25 de junio', home: ['Curazao', 'cw'], away: ['Costa de Marfil', 'ci'], info: '14:00 | Estadio Philadelphia' },
        { id: 'm56', day: 'Jueves 25 de junio', home: ['Ecuador', 'ec'], away: ['Alemania', 'de'], info: '14:00 | Estadio Nueva Jersey' },
        { id: 'm57', day: 'Jueves 25 de junio', home: ['Japón', 'jp'], away: ['Suecia', 'se'], info: '17:00 | Estadio Dallas' },
        { id: 'm58', day: 'Jueves 25 de junio', home: ['Túnez', 'tn'], away: ['Países Bajos', 'nl'], info: '17:00 | Estadio Kansas City' },
        { id: 'm59', day: 'Jueves 25 de junio', home: ['Turquía', 'tr'], away: ['Estados Unidos', 'us'], info: '20:00 | Estadio Los Angeles' },
        { id: 'm60', day: 'Jueves 25 de junio', home: ['Paraguay', 'py'], away: ['Australia', 'au'], info: '20:00 | Estadio San Francisco' },
        { id: 'm61', day: 'Viernes 26 de junio', home: ['Noruega', 'no'], away: ['Francia', 'fr'], info: '13:00 | Estadio Boston' },
        { id: 'm62', day: 'Viernes 26 de junio', home: ['Senegal', 'sn'], away: ['Irak', 'iq'], info: '13:00 | Estadio Toronto' },
        { id: 'm63', day: 'Viernes 26 de junio', home: ['Cabo Verde', 'cv'], away: ['Arabia Saudita', 'sa'], info: '18:00 | Estadio Houston' },
        { id: 'm64', day: 'Viernes 26 de junio', home: ['Uruguay', 'uy'], away: ['España', 'es'], info: '18:00 | Estadio Guadalajara' },
        { id: 'm65', day: 'Viernes 26 de junio', home: ['Egipto', 'eg'], away: ['Irán', 'ir'], info: '21:00 | Estadio Seattle' },
        { id: 'm66', day: 'Viernes 26 de junio', home: ['Nueva Zelanda', 'nz'], away: ['Bélgica', 'be'], info: '21:00 | Estadio Vancouver' },
        { id: 'm67', day: 'Sábado 27 de junio', home: ['Panamá', 'pa'], away: ['Inglaterra', 'gb-eng'], info: '15:00 | Estadio Nueva Jersey' },
        { id: 'm68', day: 'Sábado 27 de junio', home: ['Croacia', 'hr'], away: ['Ghana', 'gh'], info: '15:00 | Estadio Philadelphia' },
        { id: 'm69', day: 'Sábado 27 de junio', home: ['Colombia', 'co'], away: ['Portugal', 'pt'], info: '17:30 | Estadio Miami' },
        { id: 'm70', day: 'Sábado 27 de junio', home: ['RD Congo', 'cd'], away: ['Uzbekistán', 'uz'], info: '17:30 | Estadio Atlanta' },
        { id: 'm71', day: 'Sábado 27 de junio', home: ['Argelia', 'dz'], away: ['Austria', 'at'], info: '20:00 | Estadio Kansas City' },
        { id: 'm72', day: 'Sábado 27 de junio', home: ['Jordania', 'jo'], away: ['Argentina', 'ar'], info: '20:00 | Estadio Dallas' }
    ];

    // 3. Renderizado de la Interfaz
    const render = () => {
        const container = document.getElementById('matchesContainer');
        container.innerHTML = `
            <div class="group-header mt-6 mb-8">
                <h2>Fase de Grupos (11 al 27 de junio)</h2>
                <div class="line"></div>
            </div>`;
        let currentDay = '';

        matches.forEach(match => {
            if (match.day !== currentDay) {
                currentDay = match.day;
                container.innerHTML += `
                    <div class="group-header mt-10">
                        <h2>${currentDay}</h2>
                        <div class="line"></div>
                    </div>`;
            }

            const pred = state.predictions[match.id];
            
            container.innerHTML += `
                <div class="match-card rounded-2xl p-6 mb-4">
                    <div class="text-center text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-4">
                        <i class="fa-regular fa-calendar-check mr-1"></i> ${match.info}
                    </div>
                    
                    <div class="flex items-center justify-between mb-6">
                        <div class="flex flex-col items-center gap-2 flex-1">
                            <span class="fi fi-${match.home[1]} text-4xl"></span>
                            <span class="text-sm font-bold text-slate-200 text-center">${match.home[0]}</span>
                        </div>
                        
                        <div class="px-4 text-slate-700 font-black italic">VS</div>
                        
                        <div class="flex flex-col items-center gap-2 flex-1">
                            <span class="fi fi-${match.away[1]} text-4xl"></span>
                            <span class="text-sm font-bold text-slate-200 text-center">${match.away[0]}</span>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-3 justify-center">
                        <div class="w-full sm:flex-1 min-w-0 flex justify-center">
                            <button onclick="app.setPred('${match.id}', 'LOCAL', this)" class="btn-predict btn-local ${pred === 'LOCAL' ? 'active' : ''} w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                                <i class="fa-solid fa-house mr-2"></i>
                                <span>Local</span>
                            </button>
                        </div>
                        <div class="w-full sm:w-28 min-w-0 flex justify-center">
                            <button onclick="app.setPred('${match.id}', 'EMPATE', this)" class="btn-predict btn-draw ${pred === 'EMPATE' ? 'active' : ''} w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                                <i class="fa-solid fa-handshake mr-2"></i>
                                <span>Empate</span>
                            </button>
                        </div>
                        <div class="w-full sm:flex-1 min-w-0 flex justify-center">
                            <button onclick="app.setPred('${match.id}', 'VISITANTE', this)" class="btn-predict btn-away ${pred === 'VISITANTE' ? 'active' : ''} w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                                <i class="fa-solid fa-plane mr-2"></i>
                                <span>Visita</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        updateProgress();
    };

    // 4. Lógica de Interacción
    const setPred = (id, val, el) => {
        state.predictions[id] = val;
        // Buscar todos los botones dentro de la tarjeta del partido y actualizar estados
        const matchCard = el.closest('.match-card');
        if (matchCard) {
            matchCard.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        }
        el.classList.add('active');
        saveToLocal();
        updateProgress();
    };

    const updateProgress = () => {
        const count = Object.keys(state.predictions).length;
        const totalMatches = matches.length;
        const percent = (count / totalMatches) * 100;
        document.getElementById('progressBar').style.width = `${percent}%`;
        document.getElementById('progressText').innerText = `${count}/${totalMatches}`;
        document.getElementById('btnPdf').disabled = count < totalMatches;
    };

    // 5. Persistencia (Local, Exportar e Importar JSON)
    const saveToLocal = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

    const loadFromLocal = () => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            state = JSON.parse(saved);
            if(document.getElementById('userName')) {
                document.getElementById('userName').value = state.userName || '';
            }
        }
    };

    const saveUserName = () => {
        state.userName = document.getElementById('userName').value;
        saveToLocal();
    };

    const clearData = () => {
        if(confirm('⚠️ ¿Estás seguro de que quieres borrar todos tus pronósticos?')) {
            state.predictions = {};
            saveToLocal();
            render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const exportJSON = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", `quiniela_2026_${state.userName.replace(/\s+/g, '_') || 'backup'}.json`);
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    };

    const loadJSON = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const imported = JSON.parse(ev.target.result);
                if (imported.predictions) {
                    state = imported;
                    saveToLocal();
                    render();
                    document.getElementById('userName').value = state.userName || '';
                    alert('✅ Quiniela cargada exitosamente.');
                }
            } catch (error) {
                alert('❌ El archivo no es válido.');
            }
        };
        reader.readAsText(file);
        e.target.value = ''; // Resetear el input file
    };

    // 6. Generación de PDF (jsPDF + AutoTable)
    const generatePDF = () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Cabecera del PDF
        doc.setFillColor(15, 23, 42); // slate-900
        doc.rect(0, 0, 210, 40, 'F');
        
        doc.setTextColor(16, 185, 129); // emerald-500
        doc.setFontSize(22);
        doc.text("MI QUINIELA MUNDIAL 2026", 14, 25);
        
        doc.setTextColor(100, 116, 139); // slate-500
        doc.setFontSize(10);
        doc.text(`USUARIO: ${state.userName.toUpperCase() || 'ANÓNIMO'}`, 14, 34);
        doc.text(`FECHA: ${new Date().toLocaleDateString('es-ES')}`, 160, 34);

        // Preparar Datos para la Tabla
        const tableBody = matches.map(m => {
            const prediction = state.predictions[m.id];
            let predictedWinner = '';

            if (prediction === 'LOCAL') {
                predictedWinner = m.home[0];
            } else if (prediction === 'VISITANTE') {
                predictedWinner = m.away[0];
            } else if (prediction === 'EMPATE') {
                predictedWinner = 'Empate';
            }

            return [
                m.day,
                `${m.home[0]} vs ${m.away[0]}`,
                predictedWinner
            ];
        });

        doc.autoTable({
            startY: 45,
            head: [['DÍA', 'PARTIDO', 'MI PRONÓSTICO']],
            body: tableBody,
            theme: 'grid',
            headStyles: { fillColor: [16, 185, 129], textColor: [15, 23, 42], fontStyle: 'bold' },
            alternateRowStyles: { fillColor: [241, 245, 249] },
            styles: { fontSize: 9 }
        });

        doc.save(`Quiniela_2026_${state.userName.replace(/\s+/g, '_') || 'Usuario'}.pdf`);
    };

    // Inicialización al cargar la página
    document.addEventListener('DOMContentLoaded', () => {
        loadFromLocal();
        render();
    });

    // Exponer métodos globales usados en el HTML
    return { 
        setPred, 
        saveUserName, 
        clearData, 
        exportJSON, 
        loadJSON, 
        generatePDF 
    };
})();