
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AltınOva Resmi</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#111;color:white;font-family:Arial;text-align:center}
header{background:#c90016;padding:25px}
h1{margin:0;color:#ffd700}
nav{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;background:#222;padding:15px}
button{background:#c90016;color:white;border:0;padding:12px;border-radius:8px}
section{padding:25px}
.card{background:#252525;padding:20px;margin:15px auto;border-radius:12px;max-width:400px}
</style>
</head>
<body>
<header>
<h1>ALTINOVA FK</h1>
<p>RESMİ KULÜP UYGULAMASI</p>
</header>
<nav>
<button onclick="show('home')">Ana Sayfa</button>
<button onclick="show('team')">Takım</button>
<button onclick="show('matches')">Maçlar</button>
<button onclick="show('stats')">İstatistikler</button>
</nav>
<main id="content"></main>
<script>
function show(page){
const pages={
home:'<div class="card"><h2>AltınOva FK ailesine hoş geldin!</h2><p>Kulübümüzün resmi uygulaması.</p></div>',
team:'<div class="card"><h2>Takım Kadrosu</h2><p>Oyuncularımız burada yer alacak.</p></div>',
matches:'<div class="card"><h2>Maç Takvimi</h2><p>Maç sonuçları burada yer alacak.</p></div>',
stats:'<div class="card"><h2>Takım İstatistikleri</h2><p>Galibiyet, beraberlik ve mağlubiyetler.</p></div>'
};
document.getElementById('content').innerHTML=pages[page];
}
show('home');
</script>
</body>
</html>


