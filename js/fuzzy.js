document.addEventListener('DOMContentLoaded', () => {
    
    document.getElementById('pendapatan').addEventListener('input', (e) => {
        document.getElementById('val-pendapatan').innerText = parseFloat(e.target.value).toFixed(2);
    });
    
    document.getElementById('tanggungan').addEventListener('input', (e) => {
        document.getElementById('val-tanggungan').innerText = e.target.value;
    });
    
    document.getElementById('listrik').addEventListener('input', (e) => {
        document.getElementById('val-listrik').innerText = e.target.value;
    });

    document.getElementById('btn-hitung').addEventListener('click', hitungFuzzy);

    function hitungFuzzy() {
        const p = parseFloat(document.getElementById('pendapatan').value);
        const t = parseFloat(document.getElementById('tanggungan').value);
        const l = parseFloat(document.getElementById('listrik').value);

        let pRendah = p <= 2 ? 1 : (p >= 4 ? 0 : (4 - p) / 2);
        let pSedang = p <= 2 || p >= 8 ? 0 : (p < 5 ? (p - 2) / 3 : (8 - p) / 3);
        let pTinggi = p <= 6 ? 0 : (p >= 8 ? 1 : (p - 6) / 2);

        let tSedikit = t <= 2 ? 1 : (t >= 4 ? 0 : (4 - t) / 2);
        let tSedang = t <= 2 || t >= 6 ? 0 : (t < 4 ? (t - 2) / 2 : (6 - t) / 2);
        let tBanyak = t <= 4 ? 0 : (t >= 6 ? 1 : (t - 4) / 2);

        let lRendah = l <= 450 ? 1 : (l >= 1300 ? 0 : (1300 - l) / 850);
        let lTinggi = l <= 900 ? 0 : (l >= 2200 ? 1 : (l - 900) / 1300);
        let lSedang = 1 - Math.max(lRendah, lTinggi);

        let a1 = Math.min(pRendah, tBanyak, lRendah); let z1 = 100;
        let a2 = Math.min(pRendah, tSedang); let z2 = 80;
        let a3 = Math.min(pSedang, tBanyak); let z3 = 70;
        let a4 = Math.min(pSedang, lTinggi); let z4 = 40;
        let a5 = pTinggi; let z5 = 0;

        let totalBobot = (a1 * z1) + (a2 * z2) + (a3 * z3) + (a4 * z4) + (a5 * z5);
        let totalAlpha = a1 + a2 + a3 + a4 + a5;
        
        let finalScore = totalAlpha === 0 ? 50 : totalBobot / totalAlpha;
        finalScore = Math.round(finalScore);

        tampilkanHasil(finalScore);
    }

    function tampilkanHasil(score) {
        const resultSec = document.getElementById('result-section');
        
        resultSec.classList.remove('hidden');
        
        setTimeout(() => {
            resultSec.style.opacity = '1';
        }, 50);

        document.getElementById('final-score').innerText = score;

        const kategori = document.getElementById('final-category');
        const penjelasan = document.getElementById('final-explanation');

        if (score >= 75) {
            kategori.innerText = "Sangat Layak (Prioritas)";
            kategori.style.background = "#10b981";
            penjelasan.innerText = "Sangat direkomendasikan menerima keringanan penuh.";
        } else if (score >= 40) {
            kategori.innerText = "Dipertimbangkan";
            kategori.style.background = "#f59e0b";
            penjelasan.innerText = "Dapat diberikan keringanan sebagian.";
        } else {
            kategori.innerText = "Tidak Layak";
            kategori.style.background = "#ef4444";
            penjelasan.innerText = "Pendapatan atau daya listrik dinilai cukup stabil.";
        }
    }
});